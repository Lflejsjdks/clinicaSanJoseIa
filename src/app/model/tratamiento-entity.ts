export class TratamientoEntity {
    idSugerencias: number;
    texto: String;
    precio: number;

    constructor(idSugerencias: number, texto: String, precio: number) {
        this.idSugerencias = idSugerencias;
        this.texto = texto;
        this.precio = precio;
    }
}
