import { ChangeDetectionStrategy, Component, inject, OnInit } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { UtilService } from '../../utils/util';
import { Observable } from 'rxjs';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-header',
  imports: [RouterLink, AsyncPipe],
  templateUrl: './header.component.html',
  styles: ``,
  changeDetection: ChangeDetectionStrategy.OnPush 
})
export class HeaderComponent implements OnInit {

  isLogged: boolean = true;
  mostrarCerrarSesion: boolean = false;
  nombre$: Observable<String>;
  userAd: string = '';

  private router: Router = inject(Router);
  private util: UtilService = inject(UtilService);

  constructor() {
    this.nombre$ = this.util.nombreObservable$;
  }

  ngOnInit(): void {
    this.util.actulizarnombre();
    this.util.nombreObservable$.subscribe(nombre => {
      this.userAd = this.util.getUserAd();
  });
  }

  verificarUser(): void {
    this.isLogged = this.util.isLoggedIn();

    if (!this.isLogged) {
      this.router.navigate(['login']);
    } else {
      this.mostrarCerrarSesion = !this.mostrarCerrarSesion;
    }
  }

  cerrarSesion(): void {
    this.util.clearUser();
    this.mostrarCerrarSesion = false;
    this.router.navigate(['/']);
  }
}
