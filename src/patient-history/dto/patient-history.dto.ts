import { IsInt, IsNotEmpty, IsOptional, IsString } from "class-validator";

export class PatientHistoryDto{

    @IsInt()
    @IsNotEmpty()
    patientId: number

    @IsInt()
    @IsNotEmpty()
    doctorId: number

    @IsString()
    @IsNotEmpty()
    disease: string

    @IsInt()
    @IsNotEmpty()    
    prescriptionId: number

    @IsString()
    @IsOptional()
    notes?: string;
}

export class RecordDto{
    id: number
    patientId: number
    doctorId: number
    disease: string
    prescriptionId: string
    date: Date
    notes?: string
}

export const mapRecordToDto = (record) : RecordDto => {
    return {
        id: record.id,
        patientId: record.patientId,
        doctorId: record.doctorId,
        disease: record.disease,
        prescriptionId: record.prescriptionId,
        date: record.date,
        notes: record.notes
    }


}