import { Component, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { FechaConsultaService } from '../../service/fecha-consulta.service';
import { FechaConsulta } from '../../model/fecha-consulta';
import { Paciente } from '../../model/paciente';
import { Doctor } from '../../model/doctor';
import { TratamientoEntity } from '../../model/tratamiento-entity';
import { RecomendacionDeIa } from '../../model/recomendacion-de-ia';
import { AsistenteIaService } from '../../service/asistente-ia.service';
import { ToastrService } from 'ngx-toastr';
import { PacienteService } from '../../service/paciente.service';
import { UtilService } from '../../utils/util';
import { Router } from '@angular/router';

@Component({
  selector: 'app-crear-historial',
  imports: [FormsModule],
  templateUrl: './crear-historial.component.html',
  styles: ``
})
export class CrearHistorialComponent implements OnInit {

  private fechaConsultaService = inject(FechaConsultaService);
  private asistenciaIa = inject(AsistenteIaService);
  private toastr = inject(ToastrService);
  private pacienteService = inject(PacienteService);
  private util = inject(UtilService);
  private router = inject(Router);

  paciente: Paciente = new Paciente(0, null);
  doctor: Doctor = new Doctor(0, null, null, null);
  tratamiento: TratamientoEntity = new TratamientoEntity(0, '', 0);
  recomendacioIa: RecomendacionDeIa[] = [];
  cargando = false;

  historialChat: { sintoma: string; respuesta: string }[] = [];
  mostrarChat: boolean = false;
  mostrarFormularioPaciente: boolean = false;
  dniPendiente: string = '';

  dniPaciente: string = '';
  nuevoSintoma: string = '';
  sintomas: string = '';
  resultados: string = '';
  fechaInicio: string = '';
  fechaFinal: string = '';
  tratamientoTexto: string = '';
  precio: number = 0;

  ngOnInit(): void {
    const userUsuario = this.util.getUser()?.userUsuario ?? '';
    if(userUsuario != 'ADMIN') {
      this.router.navigate(['/']);
    }
    const datos = this.util.obtenerDatos();
    if (datos) {
      this.dniPaciente = datos.dniPaciente || '';
      this.nuevoSintoma = datos.nuevoSintoma || '';
      this.sintomas = datos.sintomas || '';
      this.resultados = datos.resultados || '';
      this.fechaInicio = datos.fechaInicio || '';
      this.fechaFinal = datos.fechaFinal || '';
      this.tratamientoTexto = datos.tratamientoTexto || '';
      this.precio = datos.precio || 0;
      this.historialChat = datos.historialChat || [];
      this.recomendacioIa = datos.recomendacioIa || [];
    }
  }

  toggleChatbot(): void {
    this.mostrarChat = !this.mostrarChat;
  }

  consultarIA(sintoma: string): void {
    const limpio = sintoma.trim();
    if (limpio.length === 0) return;

    this.asistenciaIa.getAsistenciaIa(limpio).subscribe({
      next: (res) => {
        this.historialChat.push({ sintoma: limpio, respuesta: res.respuesta });
        this.recomendacioIa.push(new RecomendacionDeIa(0, res.respuesta));
        console.log(limpio)
      },
      error: () => {
        this.toastr.error('Error al consultar la IA');
      }
    });
  }

  guardarHistorial(dniPaciente: string): void {
    try {
      this.cargando = true;

      this.pacienteService.getIdPacienteByDni(dniPaciente).subscribe({
        next: (pacienteId) => {
          this.paciente.idPaciente = pacienteId;
          this.ejecutarGuardado();
        },
        error: () => {
          this.dniPendiente = dniPaciente;
          this.util.guardarDatos({
            dniPaciente: this.dniPaciente,
            nuevoSintoma: this.nuevoSintoma,
            sintomas: this.sintomas,
            resultados: this.resultados,
            fechaInicio: this.fechaInicio,
            fechaFinal: this.fechaFinal,
            tratamientoTexto: this.tratamientoTexto,
            precio: this.precio,
            historialChat: this.historialChat,
            recomendacioIa: this.recomendacioIa
          });
          this.toastr.error('El paciente no existe. Redirigiendo a crear cuenta.');
          this.router.navigate(['registrar']);
        }
      });
    } catch(error) {
      console.error(error);
    } finally {
      this.cargando = false;
    }
    if (dniPaciente.length !== 8) {
      this.toastr.warning('El DNI debe tener 8 dígitos');
      return;
    }

    if (!this.sintomas.trim() || !this.fechaInicio || !this.tratamientoTexto.trim()) {
      this.toastr.error('Complete todos los campos obligatorios');
      return;
    }
  }

  onPacienteRegistrado(paciente: Paciente): void {
    this.paciente = paciente;
    this.mostrarFormularioPaciente = false;
    this.ejecutarGuardado();
  }

  onCancelRegistro(): void {
    this.toastr.info('Registro de paciente cancelado');
    this.mostrarFormularioPaciente = false;
  }

  private ejecutarGuardado(): void {
    try {
      this.cargando = true;

      this.tratamiento.texto = this.tratamientoTexto;
      this.tratamiento.precio = this.precio;
      this.doctor.idDoctor = this.util.getUser()?.idUsuario ?? 0;

      const fechaConsulta: FechaConsulta = {
        idFechaConsulta: 0,
        sintomas: this.sintomas,
        resultados: this.resultados,
        fechaInicio: this.fechaInicio,
        fechaFinal: this.fechaFinal,
        paciente: this.paciente,
        doctor: this.doctor,
        tratamiento: this.tratamiento,
        recomendacionesIa: this.recomendacioIa
      };

      this.fechaConsultaService.saveConsultaFecha(fechaConsulta).subscribe({
        next: () => {
          this.toastr.success('Historial guardado correctamente');
          this.util.limpiarDatos();
          this.resetFormulario();
        },
        error: (err) => {
          this.toastr.error('Error al guardar historial');
          console.log(err);
        }
      });
    } catch(error) {
      console.error(error);
    } finally {
      this.cargando = false;
    }
  }

  private resetFormulario(): void {
    this.dniPaciente = '';
    this.nuevoSintoma = '';
    this.sintomas = '';
    this.resultados = '';
    this.fechaInicio = '';
    this.fechaFinal = '';
    this.tratamientoTexto = '';
    this.precio = 0;
    this.historialChat = [];
    this.recomendacioIa = [];
  }
}
