export interface UserData {
  id?: number;
  nombres: string;
  apellidos: string;
  correo: string;
  clave: string;
  activo: number;
  fechaRegistro?: Date;
  fechaModificacion?: Date | null;
}
export class User {
  constructor(private readonly data: UserData) {}
  get id() {
    return this.data.id;
  }
  get nombres() {
    return this.data.nombres;
  }
  get apellidos() {
    return this.data.apellidos;
  }
  get correo() {
    return this.data.correo;
  }
  get clave() {
    return this.data.clave;
  }
  get activo() {
    return this.data.activo;
  }
  get fechaRegistro() {
    return this.data.fechaRegistro;
  }
  get fechaModificacion() {
    return this.data.fechaModificacion;
  }
  update(changes: Partial<Omit<UserData, 'id' | 'fechaRegistro'>>) {
    Object.assign(this.data, changes, { fechaModificacion: new Date() });
  }
}
