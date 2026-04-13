import { Routes } from '@angular/router';
import { Inicio } from './components/inicio/inicio';
import { Justificacion } from './components/justificacion/justificacion';
import { Instalacion } from './components/instalacion/instalacion';
import { PrimerosPasos } from './components/primeros-pasos/primeros-pasos';
import { Funcionamiento } from './components/funcionamiento/funcionamiento';
import { Conclusiones } from './components/conclusiones/conclusiones';
import { Utilizacion } from './components/utilizacion/utilizacion';

// Importa el resto de tus componentes aquí...

export const routes: Routes = [
  { path: 'inicio', component: Inicio },
  { path: 'justificacion', component: Justificacion },
  { path: 'instalacion', component: Instalacion },
  { path: 'primeros-pasos', component: PrimerosPasos },
  { path: 'funcionamiento', component: Funcionamiento },
  { path: 'conclusiones', component: Conclusiones },
  { path: 'utilizacion', component: Utilizacion },
  { path: '', redirectTo: '/inicio', pathMatch: 'full' } // Redirige al inicio por defecto
];

