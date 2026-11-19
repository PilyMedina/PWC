import { HttpErrorResponse } from '@angular/common/http';
import { ChangeDetectorRef, Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { CambiarPassword as CambiarPasswordRequest } from '../../../Models/Registro/Password/cambiar-password';
import { UsuarioItem } from '../../../Models/Registro/Usuarios/UsuarioItem';
import { CambiarPassword as CambiarPasswordService } from '../../Services/Registro/Password/cambiar-password';
import { UsuarioServices } from '../../Services/Registro/Usuarios/usuario-services';

@Component({
  selector: 'app-password',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './password.html',
  styleUrl: './password.scss',
})
export class Password implements OnInit {
  private readonly usuariosService = inject(UsuarioServices);
  private readonly cambiarPasswordService = inject(CambiarPasswordService);
  private readonly cdRef = inject(ChangeDetectorRef);

  usuarios: UsuarioItem[] = [];
  terminoBusqueda = '';
  usuarioSeleccionadoId: number | null = null;
  cargandoUsuarios = false;
  errorUsuarios = '';

  formularioVisible = false;
  nuevaPassword = '';
  confirmarPassword = '';
  mostrarNuevaPassword = false;
  mostrarConfirmarPassword = false;
  guardando = false;
  mensajeError = '';
  mensajeExito = '';

  ngOnInit(): void {
    this.cargarUsuarios();
  }

  get usuariosFiltrados(): UsuarioItem[] {
    const termino = this.terminoBusqueda.trim().toLowerCase();
    if (!termino) {
      return this.usuarios;
    }

    return this.usuarios.filter(usuario =>
      `${usuario.userName} ${usuario.email} ${usuario.roles.join(' ')} ${usuario.id}`
        .toLowerCase()
        .includes(termino)
    );
  }

  get usuarioSeleccionado(): UsuarioItem | null {
    return this.usuarios.find(usuario => usuario.id === this.usuarioSeleccionadoId) ?? null;
  }

  get longitudValida(): boolean {
    return this.nuevaPassword.length >= 8;
  }

  get mayusculaValida(): boolean {
    return /[A-Z]/.test(this.nuevaPassword);
  }

  get minusculaValida(): boolean {
    return /[a-z]/.test(this.nuevaPassword);
  }

  get numeroValido(): boolean {
    return /\d/.test(this.nuevaPassword);
  }

  get caracterEspecialValido(): boolean {
    return /[^A-Za-z0-9]/.test(this.nuevaPassword);
  }

  get passwordValida(): boolean {
    return (
      this.longitudValida &&
      this.mayusculaValida &&
      this.minusculaValida &&
      this.numeroValido &&
      this.caracterEspecialValido
    );
  }

  get confirmacionValida(): boolean {
    return this.confirmarPassword.length > 0 && this.nuevaPassword === this.confirmarPassword;
  }

  get formularioValido(): boolean {
    return Boolean(this.usuarioSeleccionado) && this.passwordValida && this.confirmacionValida;
  }

  cargarUsuarios(): void {
    this.cargandoUsuarios = true;
    this.errorUsuarios = '';

    this.usuariosService.obtenerTodos().subscribe({
      next: (usuarios) => {
        if (!Array.isArray(usuarios)) {
          this.usuarios = [];
          this.errorUsuarios = 'La respuesta de usuarios no tiene un formato válido.';
        } else {
          this.usuarios = usuarios;
        }
        this.cargandoUsuarios = false;
        this.cdRef.detectChanges();
      },
      error: (error: unknown) => {
        console.error('Error al cargar usuarios:', error);
        this.usuarios = [];
        this.cargandoUsuarios = false;
        this.errorUsuarios = 'No se pudieron cargar los usuarios.';
        this.cdRef.detectChanges();
      },
    });
  }

  actualizarBusqueda(): void {
    this.mensajeError = '';
    this.mensajeExito = '';
    if (
      this.usuarioSeleccionadoId !== null &&
      !this.usuariosFiltrados.some(usuario => usuario.id === this.usuarioSeleccionadoId)
    ) {
      this.usuarioSeleccionadoId = null;
      this.cerrarFormulario();
    }
  }

  cambiarUsuarioSeleccionado(): void {
    this.cerrarFormulario();
    this.mensajeError = '';
    this.mensajeExito = '';
  }

  iniciarCambioPassword(): void {
    if (!this.usuarioSeleccionado) {
      return;
    }

    this.nuevaPassword = '';
    this.confirmarPassword = '';
    this.mostrarNuevaPassword = false;
    this.mostrarConfirmarPassword = false;
    this.mensajeError = '';
    this.mensajeExito = '';
    this.formularioVisible = true;
  }

  guardar(): void {
    const usuario = this.usuarioSeleccionado;
    if (!usuario || !this.formularioValido || this.guardando) {
      this.mensajeError = 'Completa los requisitos de contraseña y confirma que coincidan.';
      return;
    }

    const datos: CambiarPasswordRequest = {
      userId: usuario.id,
      nuevaPassword: this.nuevaPassword,
    };

    this.guardando = true;
    this.mensajeError = '';
    this.mensajeExito = '';
    this.cambiarPasswordService.cambiarPassword(datos).subscribe({
      next: () => {
        this.guardando = false;
        this.formularioVisible = false;
        this.nuevaPassword = '';
        this.confirmarPassword = '';
        this.mostrarNuevaPassword = false;
        this.mostrarConfirmarPassword = false;
        this.mensajeExito = `La contraseña de ${usuario.userName} se cambió correctamente.`;
        this.cdRef.detectChanges();
      },
      error: (error: unknown) => {
        console.error('Error al cambiar la contraseña:', error);
        this.guardando = false;
        this.mensajeError = this.extraerMensajeError(error);
        this.cdRef.detectChanges();
      },
    });
  }

  toggleNuevaPassword(): void {
    this.mostrarNuevaPassword = !this.mostrarNuevaPassword;
  }

  toggleConfirmarPassword(): void {
    this.mostrarConfirmarPassword = !this.mostrarConfirmarPassword;
  }

  private cerrarFormulario(): void {
    this.formularioVisible = false;
    this.nuevaPassword = '';
    this.confirmarPassword = '';
    this.mostrarNuevaPassword = false;
    this.mostrarConfirmarPassword = false;
  }

  private extraerMensajeError(error: unknown): string {
    if (error instanceof HttpErrorResponse) {
      if (typeof error.error === 'string' && error.error.trim()) {
        return error.error;
      }

      const cuerpo = error.error as Record<string, unknown> | null;
      for (const propiedad of ['message', 'mensaje', 'detail', 'title']) {
        const mensaje = cuerpo?.[propiedad];
        if (typeof mensaje === 'string' && mensaje.trim()) {
          return mensaje;
        }
      }
    }

    return 'No se pudo cambiar la contraseña. Intenta nuevamente.';
  }
}
