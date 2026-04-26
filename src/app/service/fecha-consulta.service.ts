import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Mensaje } from '../model/mensaje';
import { FechaConsulta } from '../model/fecha-consulta';

@Injectable({
  providedIn: 'root'
})
export class FechaConsultaService {

  private url: String = 'http://localhost:8010/fechaConsulta';
  private httpCliente: HttpClient = inject(HttpClient);
  
  public saveConsultaFecha(FechaConsulta: FechaConsulta): Observable<Mensaje> {
    return this.httpCliente.post<Mensaje>(`${this.url}/saveConsulta`, FechaConsulta);
  }

  public getFechaConsultaByDni(dni: String): Observable<Mensaje | FechaConsulta[]> {
    return this.httpCliente.get<Mensaje | FechaConsulta[]>(`${this.url}/getFechaConsulta/${dni}`);
  }

  public getFechaConsultaByIdPaciente(idPaciente: number): Observable<Mensaje | FechaConsulta[]> {
    return this.httpCliente.get<Mensaje | FechaConsulta[]>(`${this.url}/getFechaConsultaByPaciente/${idPaciente}`);
  }

  public updateConsultaFecha(FechaConsulta: FechaConsulta): Observable<Mensaje> {
    return this.httpCliente.put<Mensaje>(`${this.url}/updateConsulta`, FechaConsulta);
  }
}
