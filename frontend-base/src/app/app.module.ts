import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule, HTTP_INTERCEPTORS } from '@angular/common/http';

import { AppRoutingModule } from './app-routing.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HeaderComponent } from './shared/components/header/header.component';
import { HeroComponent } from './shared/components/hero/hero.component';
import { CoursesComponent } from './shared/components/courses/courses.component';
import { BenefitsComponent } from './shared/components/benefits/benefits.component';
import { ContactComponent } from './shared/components/contact/contact.component';
import { FooterComponent } from './shared/components/footer/footer.component';
import { EnrollmentsComponent } from './features/enrollments/pages/enrollments/enrollments.component';
import { HomeComponent } from './features/home/pages/home/home.component';
import { AppComponent } from './app.component';
import { DashboardComponent } from './features/dashboard/pages/dashboard/dashboard.component';
import { CursosComponent } from './features/cursos/pages/cursos/cursos.component';
import { PanelComponent } from './features/panel/pages/panel/panel.component';
import { EstudiantesComponent } from './features/estudiantes/pages/estudiantes/estudiantes.component'; 
import { VentasComponent } from './features/ventas/pages/ventas/ventas.component';
import { VentaRegistroComponent } from './features/ventas/pages/venta-registro/venta-registro.component';
import { VentasListaComponent } from './features/ventas/pages/ventas-lista/ventas-lista.component';
import { ErrorInterceptor } from './core/interceptors/error.interceptor';
@NgModule({ 
  declarations: [
    AppComponent, 
    HeaderComponent,
    HeroComponent,
    CoursesComponent,  
    BenefitsComponent,
    ContactComponent,
    FooterComponent,
    EnrollmentsComponent,
    DashboardComponent,
    CursosComponent,
    PanelComponent,
    EstudiantesComponent,
    HomeComponent,
    VentasComponent,
    VentaRegistroComponent,
    VentasListaComponent
  ],  
  imports: [
    BrowserModule,    
    AppRoutingModule,
    HttpClientModule,
    ReactiveFormsModule,
    FormsModule
  ],
  providers: [
    {
      provide: HTTP_INTERCEPTORS,
      useClass: ErrorInterceptor,
      multi: true
    }
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }