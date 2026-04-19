# API REST en .NET - Productos y Personas

## Descripción

API REST desarrollada en .NET con el objetivo de practicar operaciones CRUD utilizando dos enfoques distintos de acceso a datos:

* Entity Framework (acceso directo)
* Stored Procedures (procedimientos almacenados)

El proyecto implementa dos entidades independientes: Productos y Personas, cada una con su propia lógica.

---

## Tecnologías utilizadas

* C#
* .NET
* Entity Framework
* SQL Server

---

## Arquitectura

El proyecto está dividido en dos módulos principales:

### Productos

* Implementación CRUD utilizando Entity Framework de forma directa
* Uso del DbContext para consultas y persistencia de datos

### Personas

* Implementación CRUD mediante Stored Procedures
* Ejecución de procedimientos con `FromSqlRaw` y `ExecuteSqlRaw`

---

## Endpoints

### Productos

Base: `api/TodoItems`

#### Obtener todos los productos

```http
GET /api/TodoItems
```

#### Obtener producto por ID

```http
GET /api/TodoItems/{id}
```

#### Crear producto

```http
POST /api/TodoItems
```

Ejemplo de request:

```json
{
  "name": "Nuevo producto",
  "isComplete": false
}
```

#### Actualizar producto

```http
PUT /api/TodoItems/{id}
```

#### Eliminar producto

```http
DELETE /api/TodoItems/{id}
```

#### Ejemplo de respuesta

```json
[
  {
    "id": 2,
    "name": "lavar la ropa y secar1",
    "isComplete": false
  },
  {
    "id": 3,
    "name": "devolver libros2",
    "isComplete": true
  }
]
```

---

### Personas

Base: `api/Personas`

#### Listar personas

```http
GET /api/Personas/listar
```

Ejecuta: `spListaPersonas`

#### Agregar persona

```http
POST /api/Personas/agregar
```

Ejecuta: `spNuevaPersona`

Ejemplo de request:

```json
{
  "nombre": "Juan",
  "apellido": "Perez",
  "edad": 30,
  "dni": "12345678"
}
```

#### Modificar persona

```http
PUT /api/Personas/modificar/{id}
```

Ejecuta: `spModificarPersona`

#### Eliminar persona

```http
DELETE /api/Personas/borrar/{id}
```

Ejecuta: `spBorrarPersona`

#### Buscar persona por nombre

```http
GET /api/Personas/buscar/{nombre}
```

Ejecuta: `spVerPersonaNombre`

#### Ejemplo de respuesta

```json
[
  {
    "id": 6,
    "nombre": "tom",
    "apellido": "jerry",
    "edad": 20,
    "dni": "31211222"
  }
]
```

---

## Diferencias de implementación

* Productos:

  * Uso directo de Entity Framework
  * Consultas con LINQ y DbContext

* Personas:

  * Uso exclusivo de Stored Procedures
  * Mayor control sobre la lógica en base de datos
  * Manejo de errores desde SQL (THROW)

---

## Cómo ejecutar el proyecto

1. Clonar el repositorio

```bash
git clone https://github.com/TU_USUARIO/TU_REPO.git
```

2. Configurar la base de datos

* Crear la base en SQL Server
* Ejecutar scripts de tablas y stored procedures
* Configurar la cadena de conexión

3. Ejecutar la API

* Abrir en Visual Studio
* Ejecutar el proyecto

---

## Notas

Este proyecto fue desarrollado con fines prácticos para comparar dos enfoques comunes en el desarrollo backend:

* Acceso directo con ORM (Entity Framework)
* Acceso mediante procedimientos almacenados

---

## Autor

Matías Molina
