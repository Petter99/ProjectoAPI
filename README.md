# 📝 API de Tareas (Task API)

Este proyecto es una API REST construida con **Node.js + Express** para la gestión de tareas.  
Permite crear, listar, actualizar, eliminar y filtrar tareas completadas.

---

## 🚀 Instalación

1. Clonar el repositorio:
   ```bash
   git clone <url-del-repositorio>
   cd <nombre-del-proyecto>
   ```

2. Instalar dependencias:
   ```bash
   npm install
   ```

3. Ejecutar el servidor:
   ```bash
   npm start
   ```
   El servidor correrá por defecto en:  
   **http://localhost:3000**

---

## 📂 Estructura del proyecto
```
├── controllers/
│   └── taskController.js   # Lógica de las rutas (CRUD de tareas)
├── routes.js               # Definición de rutas
├── database.js             # Almacenamiento en memoria (array de tareas)
├── server.js               # Punto de entrada de la app
```

---

## 📌 Endpoints disponibles

### 🔹 Obtener todas las tareas
**GET** `/tasks`

**Respuesta:**
```json
[
  {
    "id": "uuid",
    "title": "Hacer la compra",
    "state": "pendiente"
  }
]
```

---

### 🔹 Crear una nueva tarea
**POST** `/insert-task`

**Body requerido:**
```json
{
  "title": "Estudiar Express",
  "state": "pendiente"
}
```

**Respuesta:**
```json
{
  "message": "Tarea creada correctamente",
  "nuevaTarea": {
    "id": "uuid",
    "title": "Estudiar Express",
    "state": "pendiente"
  }
}
```

---

### 🔹 Obtener una tarea por ID
**GET** `/get-task/:id`

**Ejemplo:**  
`/get-task/1234`

**Respuesta:**
```json
{
  "tarea": {
    "id": "1234",
    "title": "Estudiar Express",
    "state": "pendiente"
  }
}
```

---

### 🔹 Actualizar una tarea por ID
**PUT** `/update-task/:id`

**Body permitido:**
```json
{
  "title": "Estudiar Node.js",
  "state": "completada"
}
```

**Respuesta:**
```json
{
  "message": "Tarea actualizada correctamente",
  "updatedTask": {
    "id": "1234",
    "title": "Estudiar Node.js",
    "state": "completada"
  }
}
```

---

### 🔹 Eliminar una tarea por ID
**DELETE** `/delete-task/:id`

**Respuesta:**
```json
{
  "message": "Tarea eliminada correctamente",
  "deletedTask": {
    "id": "1234",
    "title": "Estudiar Express",
    "state": "pendiente"
  }
}
```

---

### 🔹 Listar tareas completadas
**GET** `/completed-tasks`

**Respuesta:**
```json
{
  "tareasCompletadas": [
    {
      "id": "5678",
      "title": "Hacer ejercicio",
      "state": "completada"
    }
  ]
}
```

---

## 🛠 Tecnologías utilizadas
- [Node.js](https://nodejs.org/)
- [Express](https://expressjs.com/)
- [UUID](https://www.npmjs.com/package/uuid)

---


---

👨‍💻 Autor: Pedro Canil, Raquel Reyes, Obed Tuiz
