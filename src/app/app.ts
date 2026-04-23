import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { FichaEstudianteComponent} from './ficha-estudiante/ficha-estudiante';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, FormsModule, FichaEstudianteComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  protected readonly title = signal('Taller Data Binding');
  protected readonly estudiante = signal('Danny Aquerles Chacon Zambrano');
  protected readonly anio = signal(2026);

  nombreCompleto(): string {
    return `${this.estudiante()} — Unipaz ${this.anio()}`;
  }

  protected readonly logoUrl = signal('https://angular.dev/assets/images/press-kit/angular_icon_gradient.gif');
  protected readonly deshabilitado = signal(true);

  protected readonly contador = signal(0);

  incrementar(): void {
    this.contador.update(v => v + 1);
  }

  decrementar(): void {
    this.contador.update(v => v - 1);
  }

  reiniciar(): void {
    this.contador.set(0);
  }

  toggleBoton(): void {
    this.deshabilitado.update(v => !v);
  }

  protected nombreUsuario = '';
}