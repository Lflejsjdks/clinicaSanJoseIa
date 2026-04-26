import { Component, inject } from '@angular/core';
import { UsuarioService } from '../../service/usuario.service';
import { FormsModule } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { UtilService } from '../../utils/util';
import { Usuario } from '../../model/usuario';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.component.html',
  styles: ``
})
export class LoginComponent {

  dni: string = '';
  usuario: Usuario = new Usuario(0, "", "");

  private usuarioService: UsuarioService = inject(UsuarioService);
  private toastr: ToastrService = inject(ToastrService);
  private util: UtilService = inject(UtilService);
  private router: Router = inject(Router);
  cargando = false;

  logearUser() {
    console.log("Hola")
    const dniValido = /^\d{8}$/.test(this.dni);
    if (!dniValido) {
      this.toastr.error('El DNI debe tener exactamente 8 dígitos numéricos');
      return;
    }

    try {
      this.cargando = true;
      this.usuarioService.getUsuario(this.dni).subscribe({
        next: (data) => {
          const usuario = data as Usuario;

          this.util.saveUser(usuario);
          this.toastr.success('Inicio sessión correctamente', 'Exito', {
            timeOut: 3000
          });
          this.router.navigate(['/']);
        },
        error: (err) => {
          this.toastr.error(err.error.mensaje, "No encontrado");
          console.log(err)
        }
      });
    } catch(error) {
      console.log(error);
    } finally {
      this.cargando = false;
    }
  }
}
