import { Column, Entity, Index, PrimaryGeneratedColumn } from "typeorm";

@Index("idx_correo_unique", ["correo"], { unique: true })
@Entity("usuarios", { schema: "todo_list" })
export class UserEntity {
  @PrimaryGeneratedColumn({ type: "int", name: "id", unsigned: true })
  id!: number;

  @Column("varchar", { name: "nombres", length: 50 })
  nombres!: string;

  @Column("varchar", { name: "apellidos", length: 50 })
  apellidos!: string;

  @Column("varchar", { name: "correo", unique: true, length: 70 })
  correo!: string;

  @Column("varchar", { name: "clave", length: 64 })
  clave!: string;

  @Column("tinyint", { name: "activo", default: () => "'1'" })
  activo!: number;

  @Column("datetime", {
    name: "fecha_registro",
    default: () => "CURRENT_TIMESTAMP",
  })
  fechaRegistro!: Date;

  @Column("datetime", { name: "fecha_modificacion", nullable: true })
  fechaModificacion!: Date | null;

  constructor(init?: Partial<UserEntity>) {
    Object.assign(this, init);
  }
}
