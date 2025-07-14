import { Component, inject, OnInit } from '@angular/core';
import { UtilService } from '../../utils/util';
import { FechaConsultaService } from '../../service/fecha-consulta.service';
import { ToastrService } from 'ngx-toastr';
import { FormsModule } from '@angular/forms';
import { FechaConsulta } from '../../model/fecha-consulta';

@Component({
  selector: 'app-historial-paciente',
  imports: [FormsModule],
  templateUrl: './historial-paciente.component.html',
  styles: ``
})
export class HistorialPacienteComponent implements OnInit{

  private util = inject(UtilService);
  private fechaConsultaService = inject(FechaConsultaService);
  private toastr = inject(ToastrService);

  userName: String = "";
  fechaConsulta: FechaConsulta[] = [];
  dni = '';
  mostrarModal: boolean = false;
  consultaSeleccionada: FechaConsulta | null = null;

  ngOnInit(): void {
    if(this.userName != 'ADMIN') {
      this.obtenerFechaConsultaPorPaciente();
    }
  }

  buscarFechaConsultaByDni(): void {
    this.fechaConsultaService.getFechaConsultaByDni(this.dni).subscribe({
      next: (data) => {
        this.fechaConsulta = Array.isArray(data) ? data : [];
      },
      error: () => {
        this.toastr.error('No se encontraron resultados para el DNI ingresado ' + this.dni);
      }
    });
  }

  obtenerFechaConsultaPorPaciente(): void {
    this.userName = this.util.getUser()?.userUsuario ?? '';
    const idPaciente = this.util.getUser()?.idUsuario ?? 0;
    this.fechaConsultaService.getFechaConsultaByIdPaciente(idPaciente).subscribe({
      next: (data) => {
        this.fechaConsulta = Array.isArray(data) ? data : [];
      },
      error: () => {
        this.toastr.error('Error al cargar historial del paciente');
      }
    });
  }

  editarConsulta(consulta: FechaConsulta): void {
    this.consultaSeleccionada = JSON.parse(JSON.stringify(consulta));
    this.mostrarModal = true;
  }

  cerrarModal(): void {
    this.mostrarModal = false;
    this.consultaSeleccionada = null;
  }

  guardarCambios(): void {
    if (!this.consultaSeleccionada) return;

    this.fechaConsultaService.updateConsultaFecha(this.consultaSeleccionada).subscribe({
      next: () => {
        this.toastr.success('Consulta actualizada correctamente');
        this.cerrarModal();
        if(this.userName == 'ADMIN') {
          this.buscarFechaConsultaByDni();
        } else {
          this.obtenerFechaConsultaPorPaciente();
        }
      },
      error: () => {
        this.toastr.error('Error al actualizar la consulta');
      }
    });
  }
}
