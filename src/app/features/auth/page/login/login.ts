import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
  imports:[FormsModule]
})
export class Login {

  correo: string = '';
  contrasena: string = '';
  
registrar() {
  
}

}
