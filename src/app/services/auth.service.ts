import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  // Guarda el nombre del usuario que inicio sesion
  guardarUsuario(username: string): void {
    localStorage.setItem('usuario', username);
  }

  // Obtiene el nombre del usuario guardado
  obtenerUsuario(): string | null {
    return localStorage.getItem('usuario');
  }

  // Verifica si hay un usuario con sesion activa
  estaLogueado(): boolean {
    return localStorage.getItem('usuario') !== null;
  }

  // Cierra la sesion borrando el usuario guardado
  cerrarSesion(): void {
    localStorage.removeItem('usuario');
  }
}