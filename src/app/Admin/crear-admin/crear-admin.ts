import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CrearAdminService } from '../../Services/Admin/CrearAdmin/crear-admin-service';
import { CreateAdmin } from '../../../Models/Admin/CrearAdmin/crear-admin-form';
import { ChangeDetectorRef } from '@angular/core';

@Component({
  selector: 'app-crear-admin',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './crear-admin.html',
  styleUrl: './crear-admin.scss',
})
export class CrearAdmin {
  private adminService = inject(CrearAdminService);
  private cdr = inject(ChangeDetectorRef);


  errorVisible = false;
  exitoVisible = false;
  mensajeError = '';
  mensajeExito = '';
  mostrarPassword = false;

  admin: CreateAdmin = {
    nombre: '',
    apellido: '',
    correo: '',
    password: '',
  };

  get formularioListo(): boolean {
    return Object.values(this.admin).every((valor) => String(valor).trim() !== '');
  }

  get mensajeCamposVacios(): boolean {
    return !this.formularioListo;
  }

   get correoValido(): boolean {
    return /^[\w.+-]+@(gmail|hotmail)\.com$/i.test(this.admin.correo.trim());
  }

   get passwordValida(): boolean {
    return /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{9,}$/.test(
      this.admin.password
    );
  }

  guardar(): void {
    this.errorVisible = false;
    this.exitoVisible = false;
    this.mensajeError = '';
    this.mensajeExito = '';

    if (!this.formularioListo) {
      this.mensajeError = 'Ningún campo puede estar vacío.';
      this.errorVisible = true;
      return;
    }

    this.adminService.crearAdmin(this.admin).subscribe({
      next: (respuesta) => {
        console.log('Admin creado', respuesta);
        this.mensajeExito = 'El administrador y su usuario fueron creados correctamente.';
        this.exitoVisible = true;
        this.limpiar();
        this.cdr.detectChanges();
      },
      error: (error) => {

  console.log('ERROR API:', error);

  this.mensajeError =
    error?.error?.message ||
    'Ya existe un usuario con ese correo, No se pudo crear el administrador.';

  this.errorVisible = true;

  this.cdr.detectChanges();

  console.log('VISIBLE:', this.errorVisible);
  console.log('MENSAJE:', this.mensajeError);
}
  });
  }

  closeModal(): void {
    this.errorVisible = false;
    this.exitoVisible = false;
    this.mensajeError = '';
    this.mensajeExito = '';
  }

  private normalizeEmailError(mensaje: string): string {
    const text = mensaje.toLowerCase();

    if (text.includes('email') || text.includes('correo') || text.includes('exist') || text.includes('duplic')) {
      return 'Ya existe un usuario con ese correo electrónico.';
    }

    return mensaje || 'No se pudo crear el usuario.';
  }

  limpiar(): void {
    this.admin = {
      nombre: '',
      apellido: '',
      correo: '',
      password: '',
    };
    this.mostrarPassword = false;
  }
}