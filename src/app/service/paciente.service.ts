import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { DatoGeneral } from '../model/dato-general';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PacienteService {

  private url: String = 'http://localhost:8010/paciente';
  private httpCliente: HttpClient = inject(HttpClient);
  
  public savePaciente(DatoGeneral: DatoGeneral): Observable<any> {
    return this.httpCliente.post<any>(`${this.url}/guardarPaciente`, DatoGeneral);
  }

  public getIdPacienteByDni(dni: string): Observable<number> {
    return this.httpCliente.get<number>(`${this.url}/getIdPaciente/${dni}`);
  }
}
