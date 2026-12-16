import { Component, Injectable } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { serviceLogin } from '../../service/service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
  imports:[FormsModule]
})

export class Login {

  constructor(
    private serviceAuth : serviceLogin,
    private router : Router

  ){}

  correo: string = '';
  contrasena: string = '';
  
registrar() {

  const datos ={
    correo :this.correo,
    Contrasena :this.contrasena
  }; 
  

  this.serviceAuth.login(datos).subscribe({
    next: 
    (respuesta)=> {
      console.log("respuesta",respuesta);
      this.router.navigate(['/menu'])
    },
    error: (err) => console.error("error de respuesta",err)
  })
  
}

}
