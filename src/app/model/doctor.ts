import { DatoGeneral } from "./dato-general";
import { Especialidad } from "./especialidad";
import { SalaDeAtencion } from "./sala-de-atencion";

export class Doctor {
    idDoctor: number;
    datoGeneral: DatoGeneral | null;
    especialidades: Especialidad[] | null;
    salasDeAtencion: SalaDeAtencion[] | null;

    constructor(
        idDoctor: number,
        datoGeneral: DatoGeneral | null,
        especialidades: Especialidad[] | null,
        salasDeAtencion: SalaDeAtencion[] | null
    ) {
        this.idDoctor = idDoctor;
        this.datoGeneral = datoGeneral;
        this.especialidades = especialidades;
        this.salasDeAtencion = salasDeAtencion;
    }
}
