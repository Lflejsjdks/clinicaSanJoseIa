import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AsistenteIaService {

  private url: String = 'http://127.0.0.1:5000/ia';
  private httpCliente: HttpClient = inject(HttpClient);
  
  public getAsistenciaIa(sintoma: string): Observable<{ respuesta: string }> {
    const body = { sintomas: sintoma };
    return this.httpCliente.post<{ respuesta: string }>(`${this.url}/sugerir`, body);
    }
}
