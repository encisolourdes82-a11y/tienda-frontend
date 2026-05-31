import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  // URL del backend Flask corriendo en Render
  private baseUrl = 'https://tienda-backend-i3kx.onrender.com';

  constructor(private http: HttpClient) {}

  // Metodo para hacer login
  login(username: string, password: string): Observable<any> {
    return this.http.post(`${this.baseUrl}/api/login`, {
      username: username,
      password: password
    });
  }

  // Metodo para buscar producto por codigo
  buscarProducto(codigo: string): Observable<any> {
    return this.http.get(`${this.baseUrl}/api/producto/${codigo}`);
  }
}