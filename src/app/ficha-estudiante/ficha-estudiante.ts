import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-ficha-estudiante',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './ficha-estudiante.html',
  styleUrl: './ficha-estudiante.css'
})
export class FichaEstudianteComponent {


  nombre = '';
  codigo = 0;
  programa = '';
  semestre = 1;
  correo = '';
  tieneBeca = false;
  colorFavorito = '#ffffff';

  guardados = signal(0);
  estado = signal('Sin guardar');

 
  guardar() {
    console.log({
      nombre: this.nombre,
      codigo: this.codigo,
      programa: this.programa,
      semestre: this.semestre,
      correo: this.correo,
      beca: this.tieneBeca,
      color: this.colorFavorito
    });
    alert(
      `Nombre: ${this.nombre}\nCódigo: ${this.codigo}\nPrograma: ${this.programa}\nSemestre: ${this.semestre}\nCorreo: ${this.correo}\nBeca: ${this.tieneBeca ? 'Sí' : 'No'}\nColor: ${this.colorFavorito}`
    );

    this.guardados.update(v => v + 1);
    this.estado.set('Guardado ✓');
  }

  limpiar() {
    this.nombre = '';
    this.codigo = 0;
    this.programa = '';
    this.semestre = 1;
    this.correo = '';
    this.tieneBeca = false;
    this.colorFavorito = '#ffffff';
  }

  correoValido(): boolean {
    return this.correo.endsWith('@unipaz.edu.co');
  }
}