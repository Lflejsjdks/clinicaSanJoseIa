import { Component, inject, OnInit } from '@angular/core';
import { PacienteService } from '../../service/paciente.service';
import { ToastrService } from 'ngx-toastr';
import { DatoGeneral } from '../../model/dato-general';
import { FormsModule } from '@angular/forms';
import { UtilService } from '../../utils/util';
import { Router } from '@angular/router';

@Component({
  selector: 'app-registrar',
  imports: [FormsModule],
  templateUrl: './registrar.component.html',
  styles: ``
})
export class RegistrarComponent implements OnInit {

  private pacienteService: PacienteService = inject(PacienteService);
  private toastr: ToastrService = inject(ToastrService);
  private util: UtilService = inject(UtilService);
  private router: Router = inject(Router);
  cargando = false;

  datoGeneral: DatoGeneral = new DatoGeneral(
    '', '', '', '', '', '', '', 1, '', 'USER'
  );

  ngOnInit(): void {
    const userUsuario = this.util.getUser()?.userUsuario ?? '';
    if(userUsuario != 'ADMIN') {
      this.router.navigate(['/']);
    }
  }

  registrarPaciente(): void {
    try {
      this.cargando = true;
      if (
        !this.datoGeneral.dni ||
        !this.datoGeneral.nombres ||
        !this.datoGeneral.apePa ||
        !this.datoGeneral.apeMa ||
        !this.datoGeneral.direccion ||
        !this.datoGeneral.genero ||
        !this.datoGeneral.edad
      ) {
        this.toastr.error('Completa los campos obligatorios.', 'Formulario incompleto');
        return;
      }
      const dniValido = /^\d{8}$/.test(this.datoGeneral.dni);
      if (!dniValido) {
        this.toastr.error('El DNI debe tener exactamente 8 dígitos numéricos.', 'Error de validación');
        return;
      }

      this.pacienteService.savePaciente(this.datoGeneral).subscribe({
        next: (data) => {
          this.toastr.success(data?.mensaje || 'Se guardo correctamente');
          this.datoGeneral = new DatoGeneral('', '', '', '', '', '', '', 1, '', 'USER');
        },
        error: (err) => {
          const mensaje = err?.error?.mensaje || 'Error al registrar paciente.';
          this.toastr.error(mensaje, 'Error');
        }
      });
    } catch(error) {
      console.error(error);
    } finally {
      this.cargando = false;
    }
  }
}
