
import { Injectable, inject } from '@angular/core';
import {
  HubConnection,
  HubConnectionBuilder,
  HubConnectionState
} from '@microsoft/signalr';
import { Subject } from 'rxjs';
import { AuthService } from '../../../Core/Services/auth-service';

@Injectable({
  providedIn: 'root'
})
export class SeccionOcupacionHubService {

  private readonly authService = inject(AuthService);
  private hubConnection?: HubConnection;
  private connectionPromise?: Promise<void>;
  private readonly ocupacionActualizadaSubject = new Subject<number>();

  readonly ocupacionActualizada$ = this.ocupacionActualizadaSubject.asObservable();

  async conectar(): Promise<void> {
    if (!this.authService.obtenerRoles().includes('Registro')) {
      throw new Error('Solo los usuarios de Registro pueden conectarse al Hub.');
    }

    if (this.connectionPromise) {
      return this.connectionPromise;
    }

    const connection = this.hubConnection;
    if (
      connection &&
      (
        connection.state === HubConnectionState.Connected ||
        connection.state === HubConnectionState.Reconnecting
      )
    ) {
      return;
    }

    const newConnection = new HubConnectionBuilder()
      .withUrl(
        'https://localhost:7246/hubs/seccion-ocupacion',
        {
          accessTokenFactory: () => {
            const token = localStorage.getItem('token');
            if (!token) {
              throw new Error('No hay un JWT disponible para SignalR.');
            }
            return token;
          }
        }
      )
      .withAutomaticReconnect()
      .build();

    this.hubConnection = newConnection;
    newConnection.on(
      'OcupacionActualizada',
      (idOferta: number) => {
        this.ocupacionActualizadaSubject.next(idOferta);
      }
    );
    newConnection.onreconnecting((error) => {
      if (error) {
        console.error('SignalR perdió la conexión y está reconectando:', error);
      }
    });
    newConnection.onclose((error) => {
      if (error) {
        console.error('La conexión SignalR se cerró con un error:', error);
      }
    });

    this.connectionPromise = newConnection.start()
      .catch((error: unknown) => {
        if (this.hubConnection === newConnection) {
          this.hubConnection = undefined;
        }
        console.error('Error al conectar con SignalR:', error);
        throw error;
      })
      .finally(() => {
        this.connectionPromise = undefined;
      });

    return this.connectionPromise;
  }

  async desconectar(): Promise<void> {
    if (this.connectionPromise) {
      await this.connectionPromise;
    }

    const connection = this.hubConnection;
    if (connection) {
      await connection.stop();
      if (this.hubConnection === connection) {
        this.hubConnection = undefined;
      }
    }
  }
}
