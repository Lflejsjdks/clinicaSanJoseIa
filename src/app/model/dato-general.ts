export class DatoGeneral {
    dni: string;
    nombres: string;
    apePa: string;
    apeMa: string;
    direccion: string;
    telefono: string;
    correoEmail: string;
    edad: number;
    genero: string; 
    usuario: string;

    constructor(
        dni: string,
        nombres: string,
        apePa: string,
        apeMa: string,
        direccion: string,
        telefono: string,
        correoEmail: string,
        edad: number,
        genero: string,
        usuario: string
    ) {
        this.dni = dni;
        this.nombres = nombres;
        this.apePa = apePa;
        this.apeMa = apeMa;
        this.direccion = direccion;
        this.telefono = telefono;
        this.correoEmail = correoEmail;
        this.edad = edad;
        this.genero = genero;
        this.usuario = usuario;
    }
}
