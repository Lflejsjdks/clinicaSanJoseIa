import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Mensaje } from '../model/mensaje';
import { Usuario } from '../model/usuario';

@Injectable({
  providedIn: 'root'
})
export class UsuarioService {

  private url: String = 'https://sanjosewebapp-hkhhf8fra5f3f7c2.mexicocentral-01.azurewebsites.net/fechaConsulta/usuario';
  private httpCliente: HttpClient = inject(HttpClient);
  
  public getUsuario(dni: String): Observable<Mensaje | Usuario> {
    return this.httpCliente.get<Mensaje | Usuario>(`${this.url}/detail/${dni}`);
  }
}
