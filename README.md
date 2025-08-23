# ProjectoAPI

## Descripción
API RESTful para la gestión de libros y tareas. Desarrollada con Node.js y Express. Permite realizar operaciones CRUD sobre libros y tareas almacenados en memoria.

## Instalación
1. Clona el repositorio
2. Instala las dependencias:
   ```bash
   npm install
   ```
3. Inicia el servidor:
   ```bash
   node app.js
   ```

## Endpoints

### Libros
- `GET /books` — Obtiene todos los libros
- `POST /insertbook` — Inserta un nuevo libro
- `DELETE /deletebook/:id` — Elimina un libro por ID
- `PUT /updatebook/:id` — Actualiza un libro por ID

#### Ejemplo de JSON para crear/actualizar libro
```json
{
  "title": "Cien años de soledad",
  "author": "Gabriel García Márquez",
  "year": 1967
}
```

### Tareas
- `GET /tasks` — Obtiene todas las tareas
- `POST /tasks` — Crea una nueva tarea
- `DELETE /tasks/:id` — Elimina una tarea por ID
- `PUT /tasks/:id` — Actualiza una tarea por ID
- `GET /tasks/:id` — Obtiene una tarea por ID

#### Ejemplo de JSON para crear/actualizar tarea
```json
{
  "title": "Estudiar Node.js",
  "state": "pendiente"
}
```

## Estructura del proyecto
```
ProjectoAPI/
├── app.js
├── database.js
├── package.json
├── router.js
├── controllers/
│   ├── bookController.js
│   └── taskController.js
└── README.md
```

## Notas
- Los datos se almacenan en memoria (no persistentes).
- Para desarrollo y pruebas locales.
- Puedes modificar los controladores para agregar validaciones o lógica adicional.

## Autor
Petter99
