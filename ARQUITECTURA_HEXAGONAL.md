# API de usuarios con arquitectura hexagonal

Se implementó una API REST para administrar usuarios mediante NestJS, TypeORM y arquitectura hexagonal.

La configuración de conexión definida en `src/app.module.ts` conserva las credenciales y los parámetros originales. Únicamente se agregó el registro de la entidad `Usuarios` y del módulo `UsersModule`.

## Endpoints

| Método | Ruta | Descripción | Respuesta exitosa |
| --- | --- | --- | --- |
| `POST` | `/api/users` | Crea un usuario | `201 Created` |
| `GET` | `/api/users/:id` | Consulta un usuario por su ID | `200 OK` |
| `PATCH` | `/api/users/:id` | Actualiza parcialmente un usuario | `200 OK` |
| `DELETE` | `/api/users/:id` | Elimina un usuario | `204 No Content` |

No se implementó una consulta para listar todos los usuarios, pues el alcance solicitado contempla únicamente la consulta por ID.

## Ejemplo de creación

```json
{
  "nombres": "Cristian",
  "apellidos": "Leon",
  "correo": "cristian@example.com",
  "clave": "mi-clave",
  "activo": 1
}
```

El campo `activo` es opcional durante la creación y toma el valor `1` por defecto.

## Organización de la arquitectura

### Dominio

Contiene el modelo `User` y el puerto `UserRepository`. Esta capa representa las reglas principales de la aplicación y no depende de NestJS ni de TypeORM.

- `src/users/domain/user.ts`
- `src/users/domain/user.repository.ts`

### Aplicación

Contiene los DTO y los casos de uso que coordinan las operaciones disponibles:

- Crear un usuario.
- Consultar un usuario por ID.
- Actualizar un usuario.
- Eliminar un usuario.

Archivos:

- `src/users/application/user.dto.ts`
- `src/users/application/user.use-cases.ts`

### Infraestructura

Contiene los adaptadores que conectan la aplicación con HTTP y MySQL:

- Controlador REST de usuarios.
- Implementación TypeORM del repositorio.
- Entidad de persistencia `Usuarios`, basada en `output/entities/usuarios.ts`.
- Módulo de NestJS encargado de enlazar los puertos con sus adaptadores.

Archivos principales:

- `src/users/infrastructure/users.controller.ts`
- `src/users/infrastructure/users.module.ts`
- `src/users/infrastructure/persistence/usuarios.entity.ts`
- `src/users/infrastructure/persistence/typeorm-user.repository.ts`

## Validaciones y manejo de errores

- Los nombres y apellidos admiten hasta 50 caracteres.
- El correo debe tener un formato válido y admite hasta 70 caracteres.
- La clave admite entre 1 y 64 caracteres.
- `activo` solamente admite los valores `0` o `1`.
- Un usuario inexistente produce una respuesta `404 Not Found`.
- Un correo duplicado produce una respuesta `409 Conflict`.
- Los campos no declarados en los DTO son rechazados por el `ValidationPipe` global.
- La propiedad `clave` no se incluye en las respuestas HTTP.
- Los correos se normalizan a minúsculas antes de persistirlos.

## Verificación

La implementación fue comprobada mediante:

```bash
npm run build
npx eslint "src/users/**/*.ts" "src/app.module.ts"
```

Ambas verificaciones finalizaron correctamente. No se realizaron operaciones contra el servidor remoto para evitar modificar los datos existentes.

## Pruebas

No se agregaron pruebas unitarias ni pruebas de integración en esta etapa, de acuerdo con el alcance solicitado.
