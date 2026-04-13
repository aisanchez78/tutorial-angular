import { Component } from '@angular/core';

@Component({
  selector: 'app-primeros-pasos',
  standalone: true,
  imports: [],
  templateUrl: './primeros-pasos.html',
  styleUrl: './primeros-pasos.css'
})
export class PrimerosPasos {
  // Definimos una variable para el ejemplo de Hola Mundo
  public title: string = '¡Hola Mundo desde Angular!';
  public framework: string = 'Angular 18';
}