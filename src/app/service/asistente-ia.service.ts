import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AsistenteIaService {

  private url: String = 'https://sanjoseia-fsabhcbza7dje7fy.mexicocentral-01.azurewebsites.net/ia';
  private httpCliente: HttpClient = inject(HttpClient);
  
  public getAsistenciaIa(sintoma: string): Observable<{ respuesta: string }> {
    const body = { sintomas: sintoma };
    return this.httpCliente.post<{ respuesta: string }>(`${this.url}/sugerir`, body);
    }
}
