import { Email } from "@/shared/object-value/email.vo";
import { JsonUserData, UserData, UserDataUpdate } from "./types/user-data";
import { Serializable } from "@/shared/contracts/serializable";
import { AlreadyInactiveException } from "./exceptions/already-inactive";

export class User implements Serializable<JsonUserData> {
    constructor(private readonly data: UserData) { }

    get id() {
        return this.data.id;
    }
    get nombres() {
        return this.data.nombres;
    }
    get apellidos() {
        return this.data.apellidos;
    }
    get correo():Email {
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
    update(changes: UserDataUpdate) {
        Object.assign(this.data, changes, { fechaModificacion: new Date() });
    }
    changeEmail(rawEmail:string) {
        this.data.correo = new Email(rawEmail);
    }
    toJson(): JsonUserData {
        return {
            ...this.data,
            correo: this.data.correo.value
        };
    } 
    
    inactiveUser() {
        if ( this.activo === false) {
            throw new AlreadyInactiveException("El usuario ya se encuentra inactivo");
        }
        this.data.activo = false;
    }

}