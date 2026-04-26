import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Mensaje } from '../model/mensaje';
import { Usuario } from '../model/usuario';

@Injectable({
  providedIn: 'root'
})
export class UsuarioService {

  private url: String = 'http://localhost:8010/usuario';
  private httpCliente: HttpClient = inject(HttpClient);
  
  public getUsuario(dni: String): Observable<Mensaje | Usuario> {
    return this.httpCliente.get<Mensaje | Usuario>(`${this.url}/detail/${dni}`);
  }
}
