import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './componentes/header/header';
import { Footer } from "./componentes/footer/footer";
import { Main } from "./componentes/main/main"; // ajuste o caminho e extensão se necessário

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Header, Footer, Main],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class AppComponent {
  protected readonly title = signal('resumoangular');
}
