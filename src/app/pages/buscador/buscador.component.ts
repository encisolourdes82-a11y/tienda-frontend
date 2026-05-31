import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../services/api.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-buscador',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './buscador.component.html',
  styleUrls: ['./buscador.component.css']
})
export class BuscadorComponent implements OnInit {

  codigoBusqueda: string = '';
  producto: any = null;
  mensajeError: string = '';
  cargando: boolean = false;

  constructor(
    private apiService: ApiService,
    private authService: AuthService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    if (!this.authService.estaLogueado()) {
      this.router.navigate(['/login']);
    }
  }

  buscarProducto(): void {
    if (!this.codigoBusqueda.trim()) {
      this.mensajeError = 'Por favor ingresa un código de producto';
      this.producto = null;
      return;
    }

    this.cargando = true;
    this.mensajeError = '';
    this.producto = null;

    this.apiService.buscarProducto(this.codigoBusqueda.trim()).subscribe({
      next: (respuesta) => {
        this.producto = respuesta;
        this.cargando = false;
        this.cdr.detectChanges();

      },
      error: (error) => {
        this.cargando = false;
        if (error.status === 404) {
          this.mensajeError = `No se encontró ningún producto con el código "${this.codigoBusqueda}"`;
        } else {
          this.mensajeError = 'Error al conectar con el servidor';
        }
      }
    });
  }

  limpiarBusqueda(): void {
    this.codigoBusqueda = '';
    this.producto = null;
    this.mensajeError = '';
  }

  regresar(): void {
    this.router.navigate(['/principal']);
  }
}