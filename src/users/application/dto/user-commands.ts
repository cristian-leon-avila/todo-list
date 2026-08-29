import { JsonUserData } from "@/users/domain/types/user-data";


export type CreateUserCommand = Omit<JsonUserData, 'id' | 'fechaRegistro' | 'fechaModificacion'>;
export type UpdateUserCommand = Partial<Pick<JsonUserData, 'nombres' | 'apellidos' | 'correo'>>;