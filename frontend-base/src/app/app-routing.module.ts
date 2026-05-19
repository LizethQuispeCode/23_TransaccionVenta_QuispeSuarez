import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { EnrollmentsComponent } from './features/enrollments/pages/enrollments/enrollments.component';
import { HomeComponent } from './features/home/pages/home/home.component';
import { CursosComponent } from './features/cursos/pages/cursos/cursos.component';
import { DashboardComponent } from './features/dashboard/pages/dashboard/dashboard.component';
import { PanelComponent } from './features/panel/pages/panel/panel.component';
import { EstudiantesComponent } from './features/estudiantes/pages/estudiantes/estudiantes.component';
import { VentasComponent } from './features/ventas/pages/ventas/ventas.component';
import { VentaRegistroComponent } from './features/ventas/pages/venta-registro/venta-registro.component';
import { VentasListaComponent } from './features/ventas/pages/ventas-lista/ventas-lista.component';
const routes: Routes = [

  {
    path: '',
    component: HomeComponent
  },

  {
    path: 'dashboard',
    component: DashboardComponent,
    children: [

      {
        path: '',
        component: PanelComponent
      },

      {
        path: 'enrollments',
        component: EnrollmentsComponent
      },

      {
        path: 'cursos',
        component: CursosComponent
      },
      
      {
        path: 'estudiantes',
        component: EstudiantesComponent
      },

      {
        path: 'ventas',
        component: VentasComponent,
        children: [
          {
            path: '',
            pathMatch: 'full',
            redirectTo: 'nuevo'
          },
          {
            path: 'nuevo',
            component: VentaRegistroComponent
          },
          {
            path: 'lista',
            component: VentasListaComponent
          }
        ]
      }
    ]
  }

];
@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})


export class AppRoutingModule { }
