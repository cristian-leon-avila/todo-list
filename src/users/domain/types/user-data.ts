import { Email } from "@/shared/object-value/email.vo";

export interface UserData {
  id?: number;
  nombres: string;
  apellidos: string;
  correo: Email;
  clave: string;
  activo: boolean;
  fechaRegistro?: Date;
  fechaModificacion?: Date | null;
}

export interface JsonUserData {
  id?: number;
  nombres: string;
  apellidos: string;
  correo: string;
  clave: string;
  activo: boolean;
  fechaRegistro?: Date;
  fechaModificacion?: Date | null;
}

export type UserDataUpdate = Partial<Omit<UserData, 'id' | 'fechaRegistro'>>;

