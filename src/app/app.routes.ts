import { Routes } from '@angular/router';
import { HomeComponent } from './page/home/home.component';
import { NosotrosComponent } from './page/nosotros/nosotros.component';
import { ContactoComponent } from './page/contacto/contacto.component';
import { ConveniosComponent } from './page/convenios/convenios.component';
import { LoginComponent } from './page/login/login.component';
import { RegistrarComponent } from './page/registrar/registrar.component';
import { CrearHistorialComponent } from './page/crear-historial/crear-historial.component';
import { HistorialPacienteComponent } from './page/historial-paciente/historial-paciente.component';

export const routes: Routes = [
    {path: '', component: HomeComponent},
    {path: 'nosotros', component: NosotrosComponent},
    {path: 'contactos', component: ContactoComponent},
    {path: 'convenios', component: ConveniosComponent},
    {path: 'login', component: LoginComponent},
    {path: 'registrar', component: RegistrarComponent},
    {path: 'crearHistorial', component: CrearHistorialComponent},
    {path: 'historialPaciente', component: HistorialPacienteComponent}
];
