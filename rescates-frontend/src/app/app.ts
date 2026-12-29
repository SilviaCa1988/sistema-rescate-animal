
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

interface Rescate {
  id?: number;
  titulo: string;
  descripcion: string;
  categoria: string;
  urgencia: string;
  estado: string;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {

  private apiUrl = 'http://localhost:8080/rescates';

  rescates: Rescate[] = [];

  rescate: Rescate = this.nuevoRescate();

  mensaje = '';
  editando = false;

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.listarRescates();
  }

  nuevoRescate(): Rescate {
    return {
      titulo: '',
      descripcion: '',
      categoria: '',
      urgencia: '',
      estado: ''
    };
  }

  listarRescates(): void {
    this.http.get<Rescate[]>(this.apiUrl).subscribe({
      next: (datos) => {
        this.rescates = datos;
      },
      error: () => {
        this.mensaje = 'No se pudieron cargar los rescates.';
      }
    });
  }

  guardarRescate(): void {
    if (
      !this.rescate.titulo.trim() ||
      !this.rescate.descripcion.trim() ||
      !this.rescate.categoria ||
      !this.rescate.urgencia ||
      !this.rescate.estado
    ) {
      this.mensaje = 'Completa todos los campos.';
      return;
    }

    if (this.editando && this.rescate.id !== undefined) {
      this.http.put(
        `${this.apiUrl}/${this.rescate.id}`,
        this.rescate
      ).subscribe({
        next: () => {
          this.mensaje = 'Rescate actualizado correctamente.';
          this.limpiarFormulario();
          this.listarRescates();
        },
        error: () => {
          this.mensaje = 'No se pudo actualizar el rescate.';
        }
      });
    } else {
      this.http.post(this.apiUrl, this.rescate).subscribe({
        next: () => {
          this.mensaje = 'Rescate registrado correctamente.';
          this.limpiarFormulario();
          this.listarRescates();
        },
        error: () => {
          this.mensaje = 'No se pudo registrar el rescate.';
        }
      });
    }
  }

  editarRescate(item: Rescate): void {
    this.rescate = { ...item };
    this.editando = true;
    this.mensaje = 'Editando el caso seleccionado.';
  }

  eliminarRescate(id?: number): void {
    if (id === undefined) return;

    if (confirm('¿Deseas eliminar este rescate?')) {
      this.http.delete(`${this.apiUrl}/${id}`).subscribe({
        next: () => {
          this.mensaje = 'Rescate eliminado correctamente.';
          this.listarRescates();
        },
        error: () => {
          this.mensaje = 'No se pudo eliminar el rescate.';
        }
      });
    }
  }

  limpiarFormulario(): void {
    this.rescate = this.nuevoRescate();
    this.editando = false;
  }
      contarEstado(estado: string): number {
    return this.rescates.filter(
      rescate => rescate.estado === estado
    ).length;
  }
}
