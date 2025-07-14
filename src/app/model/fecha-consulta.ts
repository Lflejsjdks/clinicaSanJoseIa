import { Doctor } from "./doctor";
import { Paciente } from "./paciente";
import { RecomendacionDeIa } from "./recomendacion-de-ia";
import { TratamientoEntity } from "./tratamiento-entity";

export class FechaConsulta {
    idFechaConsulta: number;
    sintomas: String;
    fechaInicio: String;
    fechaFinal: String; 
    resultados: String;
    paciente: Paciente;
    doctor: Doctor;
    tratamiento: TratamientoEntity;
    recomendacionesIa: RecomendacionDeIa[];

    constructor(
        idFechaConsulta: number,
        sintomas: String,
        fechaInicio: String,
        fechaFinal: String,
        resultados: String,
        paciente: Paciente,
        doctor: Doctor,
        tratamiento: TratamientoEntity,
        recomendacionesIa: RecomendacionDeIa[]
    ) {
        this.idFechaConsulta = idFechaConsulta;
        this.sintomas = sintomas;
        this.fechaInicio = fechaInicio;
        this.fechaFinal = fechaFinal;
        this.resultados = resultados;
        this.paciente = paciente;
        this.doctor = doctor;
        this.tratamiento = tratamiento;
        this.recomendacionesIa = recomendacionesIa;
    }
}
