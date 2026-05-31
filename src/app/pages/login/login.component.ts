import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../services/api.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {

  username: string = '';
  password: string = '';
  mensajeError: string = '';
  cargando: boolean = false;

  constructor(
    private apiService: ApiService,
    private authService: AuthService,
    private router: Router
  ) {}

  iniciarSesion(): void {
    if (!this.username || !this.password) {
      this.mensajeError = 'Por favor ingresa usuario y contraseña';
      return;
    }

    this.cargando = true;
    this.mensajeError = '';

    this.apiService.login(this.username, this.password).subscribe({
      next: (respuesta) => {
        this.authService.guardarUsuario(respuesta.usuario);
        this.cargando = false;
        this.router.navigate(['/principal']);
      },
      error: (error) => {
        this.cargando = false;
        if (error.status === 401) {
          this.mensajeError = 'Usuario o contraseña incorrectos';
        } else {
          this.mensajeError = 'Error al conectar con el servidor';
        }
      }
    });
  }
}