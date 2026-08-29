export class Email {

    constructor(private readonly _value:string) {
        const normalized = _value.trim().toLowerCase();
        if ( !normalized ||
            !/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(normalized)
        ) {
            throw new Error("Correo inválido");
        }
    }

    get value():string {
        return this._value;
    }

    equals(otherEmail: Email) {
        return this._value === otherEmail.value;
    }
}