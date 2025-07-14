import { DatoGeneral } from "./dato-general";

export class Paciente {
    idPaciente: number;
    datoGeneral: DatoGeneral | null;

    constructor(idPaciente: number, datoGeneral: DatoGeneral | null) {
        this.idPaciente = idPaciente;
        this.datoGeneral = datoGeneral;
    }
}
