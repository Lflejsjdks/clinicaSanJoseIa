import { Injectable } from "@angular/core";
import { Usuario } from "../model/usuario";
import { BehaviorSubject } from "rxjs";

@Injectable({
  providedIn: 'root'
})
export class UtilService {
    private readonly USER_STORAGE_KEY = 'currentUser'; 
    private nombre$ = new BehaviorSubject<String>('');
	public nombreObservable$ = this.nombre$.asObservable();

    private STORAGE_KEY = 'formularioHistorialData';

    guardarDatos(data: any): void {
        localStorage.setItem(this.STORAGE_KEY, JSON.stringify(data));
    }

    obtenerDatos(): any | null {
        const json = localStorage.getItem(this.STORAGE_KEY);
        return json ? JSON.parse(json) : null;
    }

    limpiarDatos(): void {
        localStorage.removeItem(this.STORAGE_KEY);
    }
    
    public saveUser(usuario: Usuario): void {
        try {
            localStorage.setItem(this.USER_STORAGE_KEY, JSON.stringify(usuario));
            this.nombre$.next(usuario.nomUsuario);
        } catch (e) {
            console.error('Error al guardar datos en localStorage:', e);
        }
    }

    public getUser(): Usuario | null {
        try {
        const userDataString = localStorage.getItem(this.USER_STORAGE_KEY);
        
        if (userDataString) {
            const userData = JSON.parse(userDataString);
            return userData as Usuario;
        }
        } catch (e) {
            console.error('Error al leer datos de localStorage o parsear JSON:', e);
        }
        return null;
    }

    public getUserAd(): string {
        try {
            const userDataString = localStorage.getItem(this.USER_STORAGE_KEY);
            if (userDataString) {
                const userData = JSON.parse(userDataString);
                userData as Usuario;
                return userData.userUsuario;
            }
        } catch (e) {
            console.error('Error al leer datos de localStorage o parsear JSON:', e);
        }
        return '';
    }

    public clearUser(): void {
        try {
            localStorage.removeItem(this.USER_STORAGE_KEY);
            this.nombre$.next("");
        } catch (e) {
            console.error('Error al eliminar datos de localStorage:', e);
        }
    }

    public isLoggedIn(): boolean {
        return this.getUser() !== null;
    }

    public actulizarnombre(): void {
        const userDataString = localStorage.getItem(this.USER_STORAGE_KEY);
        
        if (userDataString) {
            const userData = JSON.parse(userDataString);
            userData as Usuario;
            this.nombre$.next(userData.nomUsuario);
        }
    }
}