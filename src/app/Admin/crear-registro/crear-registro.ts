import { HttpErrorResponse } from '@angular/common/http';
import { Component, DestroyRef, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormsModule, NgForm } from '@angular/forms';
import { finalize } from 'rxjs';
import { CreateRegistro } from '../../../Models/Admin/Registro/create-registro';
import { RegistroService } from '../../Services/Admin/Registro/registro-service';

type PasswordRule = 'length' | 'lowercase' | 'uppercase' | 'number' | 'symbol';

@Component({
  selector: 'app-crear-registro',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './crear-registro.html',
  styleUrl: './crear-registro.scss',
})
export class CrearRegistro {
  private readonly registroService = inject(RegistroService);
  private readonly destroyRef = inject(DestroyRef);
  private readonly passwordPattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{9,}$/;

  readonly passwordRules: ReadonlyArray<{ id: PasswordRule; label: string }> = [
    { id: 'length', label: 'Al menos 9 caracteres' },
    { id: 'lowercase', label: 'Una letra minúscula' },
    { id: 'uppercase', label: 'Una letra mayúscula' },
    { id: 'number', label: 'Un número' },
    { id: 'symbol', label: 'Un símbolo' },
  ];

  registro: CreateRegistro = this.registroVacio();
  submitted = false;
  submitting = false;
  mostrarPassword = false;
  mensajeEstado = '';
  estadoExitoso = false;
  correoYaRegistrado = false;

  passwordRuleMet(rule: PasswordRule): boolean {
    switch (rule) {
      case 'length':
        return this.registro.password.length >= 9;
      case 'lowercase':
        return /[a-z]/.test(this.registro.password);
      case 'uppercase':
        return /[A-Z]/.test(this.registro.password);
      case 'number':
        return /\d/.test(this.registro.password);
      case 'symbol':
        return /[^A-Za-z0-9]/.test(this.registro.password);
    }
  }

  guardar(form: NgForm): void {
    this.submitted = true;
    this.mensajeEstado = '';
    this.correoYaRegistrado = false;

    if (this.submitting) {
      return;
    }

    form.control.markAllAsTouched();
    if (form.invalid || !this.passwordPattern.test(this.registro.password)) {
      return;
    }

    const dto: CreateRegistro = {
      nombre: this.registro.nombre.trim(),
      apellido: this.registro.apellido.trim(),
      correo: this.registro.correo.trim(),
      password: this.registro.password,
    };

    this.submitting = true;
    this.registroService
      .crearRegistro(dto)
      .pipe(
        takeUntilDestroyed(this.destroyRef),
        finalize(() => {
          this.submitting = false;
        }),
      )
      .subscribe({
        next: (respuesta) => {
          if (!respuesta.success) {
            this.estadoExitoso = false;
            this.mensajeEstado = this.mensajeDeServidor(respuesta.message);
            return;
          }

          this.estadoExitoso = true;
          this.mensajeEstado = respuesta.message || 'El usuario de Registro fue creado correctamente.';
          this.limpiar(form);
        },
        error: (error: unknown) => {
          this.estadoExitoso = false;
          this.mensajeEstado = this.mensajeDeError(error);
        },
      });
  }

  limpiar(form: NgForm): void {
    this.registro = this.registroVacio();
    this.submitted = false;
    this.mostrarPassword = false;
    this.correoYaRegistrado = false;
    form.resetForm(this.registro);
  }

  correoCambio(): void {
    this.correoYaRegistrado = false;
  }

  private registroVacio(): CreateRegistro {
    return {
      nombre: '',
      apellido: '',
      correo: '',
      password: '',
    };
  }

  private mensajeDeServidor(mensaje: string): string {
    if (this.esCorreoDuplicado(mensaje)) {
      this.correoYaRegistrado = true;
      return 'Ese correo electrónico ya está registrado.';
    }
    return mensaje || 'No se pudo crear el usuario. Inténtalo nuevamente.';
  }

  private mensajeDeError(error: unknown): string {
    if (!(error instanceof HttpErrorResponse)) {
      return 'No se pudo completar la solicitud. Inténtalo nuevamente.';
    }

    const mensaje = this.extraerMensaje(error.error);
    if (this.esCorreoDuplicado(mensaje)) {
      this.correoYaRegistrado = true;
      return 'Ese correo electrónico ya está registrado.';
    }

    if (/password|contraseñ/i.test(mensaje)) {
      return 'La contraseña no cumple los requisitos de seguridad indicados.';
    }

    return mensaje || 'No se pudo crear el usuario. Verifica los datos e inténtalo nuevamente.';
  }

  private extraerMensaje(payload: unknown): string {
    if (typeof payload === 'string') {
      return payload;
    }
    if (typeof payload !== 'object' || payload === null) {
      return '';
    }

    const respuesta = payload as Record<string, unknown>;
    const partes: string[] = [];
    for (const key of ['message', 'title', 'detail']) {
      const value = respuesta[key];
      if (typeof value === 'string') {
        partes.push(value);
      }
    }

    const errores = respuesta['errors'];
    if (typeof errores === 'object' && errores !== null) {
      for (const value of Object.values(errores as Record<string, unknown>)) {
        if (typeof value === 'string') {
          partes.push(value);
        } else if (Array.isArray(value)) {
          partes.push(...value.filter((item): item is string => typeof item === 'string'));
        }
      }
    }

    return partes.join(' ').trim();
  }

  private esCorreoDuplicado(mensaje: string): boolean {
    return /email|correo/i.test(mensaje) &&
      /exist|already|taken|duplic|registrad/i.test(mensaje);
  }
}
