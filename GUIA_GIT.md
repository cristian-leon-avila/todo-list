# Guía rápida de comandos Git

## Configuración inicial

| Comando | Descripción |
| --- | --- |
| `git config --global user.name "Tu nombre"` | Configura el nombre que aparecerá en tus commits. |
| `git config --global user.email "correo@ejemplo.com"` | Configura el correo asociado a tus commits. |
| `git config --list` | Muestra la configuración activa de Git. |

## Crear u obtener un repositorio

| Comando | Descripción |
| --- | --- |
| `git init` | Inicializa un repositorio Git en la carpeta actual. |
| `git clone <url>` | Descarga una copia completa de un repositorio remoto. |
| `git remote -v` | Lista los repositorios remotos configurados. |
| `git remote add origin <url>` | Agrega un remoto llamado `origin`. |

## Trabajo diario

| Comando | Descripción |
| --- | --- |
| `git status` | Muestra la rama actual y los archivos modificados, preparados o sin seguimiento. |
| `git add <archivo>` | Prepara un archivo para el siguiente commit. |
| `git add .` | Prepara todos los cambios de la carpeta actual. Conviene revisar antes con `git status`. |
| `git commit -m "mensaje"` | Crea un commit con los cambios preparados. |
| `git diff` | Muestra cambios que todavía no se han preparado. |
| `git diff --staged` | Muestra los cambios preparados para el próximo commit. |
| `git log --oneline --graph --decorate --all` | Presenta el historial compacto con ramas y merges. |
| `git show <commit>` | Muestra los detalles y cambios de un commit. |

## Ramas y merges

| Comando | Descripción |
| --- | --- |
| `git branch` | Lista las ramas locales. |
| `git branch -a` | Lista las ramas locales y remotas. |
| `git switch <rama>` | Cambia a una rama existente. |
| `git switch -c <nueva-rama>` | Crea una rama y cambia a ella. |
| `git branch -d <rama>` | Elimina una rama local que ya fue integrada. |
| `git merge <rama>` | Integra la rama indicada en la rama actual. |
| `git merge --abort` | Cancela un merge con conflictos y vuelve al estado anterior. |
| `git rebase <rama-base>` | Reaplica los commits de la rama actual sobre otra base. Reescribe historial. |
| `git rebase --abort` | Cancela un rebase en curso. |

### Flujo típico para integrar una rama en `main`

```bash
git status
git switch main
git pull --ff-only origin main
git merge nombre-de-la-rama
git push origin main
```

Antes de hacer el merge, `git status` debería mostrar un árbol de trabajo limpio. Si aparecen conflictos, edita los archivos afectados, ejecuta `git add <archivo>` por cada conflicto resuelto y finaliza con `git commit`.

## Sincronización con un remoto

| Comando | Descripción |
| --- | --- |
| `git fetch origin` | Descarga referencias y commits del remoto sin modificar la rama actual. |
| `git pull` | Descarga e integra los cambios remotos en la rama actual. |
| `git pull --ff-only` | Actualiza únicamente si puede avanzar sin crear un commit de merge. |
| `git push origin <rama>` | Publica una rama en el remoto `origin`. |
| `git push -u origin <rama>` | Publica la rama y configura su seguimiento remoto. |

## Guardar cambios temporalmente

| Comando | Descripción |
| --- | --- |
| `git stash push -m "descripción"` | Guarda temporalmente los cambios sin confirmar. |
| `git stash list` | Lista los cambios guardados temporalmente. |
| `git stash pop` | Recupera el último stash y lo elimina de la lista si se aplica correctamente. |
| `git stash apply stash@{0}` | Aplica un stash específico sin eliminarlo de la lista. |

## Corregir o deshacer cambios

| Comando | Descripción |
| --- | --- |
| `git restore <archivo>` | Descarta cambios locales no preparados de un archivo. |
| `git restore --staged <archivo>` | Retira un archivo del área de preparación sin borrar sus cambios. |
| `git commit --amend` | Modifica el commit más reciente. Reescribe ese commit. |
| `git revert <commit>` | Crea un nuevo commit que revierte otro; es apropiado para historial compartido. |
| `git reset --soft HEAD~1` | Elimina el último commit y conserva sus cambios preparados. |
| `git reset --mixed HEAD~1` | Elimina el último commit y conserva sus cambios sin preparar. |
| `git reset --hard <commit>` | Mueve la rama y descarta cambios. **Puede causar pérdida de trabajo.** |
| `git clean -n` | Previsualiza qué archivos sin seguimiento serían eliminados. |
| `git clean -fd` | Elimina archivos y carpetas sin seguimiento. **Puede causar pérdida de trabajo.** |

## Etiquetas y búsqueda

| Comando | Descripción |
| --- | --- |
| `git tag` | Lista las etiquetas del repositorio. |
| `git tag -a v1.0.0 -m "Versión 1.0.0"` | Crea una etiqueta anotada. |
| `git push origin v1.0.0` | Publica una etiqueta específica. |
| `git blame <archivo>` | Indica qué commit modificó por última vez cada línea. |
| `git log -- <archivo>` | Muestra el historial de un archivo. |

## Buenas prácticas

- Ejecuta `git status` y revisa `git diff` antes de cada commit.
- Haz commits pequeños, coherentes y con mensajes claros.
- Actualiza tu rama antes de integrarla y ejecuta las pruebas del proyecto.
- Evita `git push --force` en ramas compartidas. Si necesitas actualizar una rama propia tras un rebase, prefiere `git push --force-with-lease`.
- No confirmes secretos, contraseñas ni archivos `.env`; inclúyelos en `.gitignore`.
