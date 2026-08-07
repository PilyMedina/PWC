import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { CrearAdminService } from '../../Services/Admin/CrearAdmin/crear-admin-service';
import { CreateAdmin} from '../../../Models/Admin/CrearAdmin/crear-admin-form';


@Component({
  selector: 'app-crear-admin',
  standalone:true,
  imports:[FormsModule],
  templateUrl:'./crear-admin.html',
  styleUrl:'./crear-admin.scss'
})
export class CrearAdmin {


private adminService = inject(CrearAdminService);


admin: CreateAdmin = {
  nombre:'',
  apellido:'',
  correo:'',
  password:''
};



guardar(){

 this.adminService.crearAdmin(this.admin)
 .subscribe({

  next:(respuesta)=>{
    console.log("Admin creado", respuesta);

    this.limpiar();
  },

  error:(error)=>{
    console.error(error);
  }

 });

}



limpiar(){

 this.admin = {
  nombre:'',
  apellido:'',
  correo:'',
  password:''
 };

}

}