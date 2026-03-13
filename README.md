# Expense Tracker API

## Descripción

API para el seguimiento de gastos. Implementada en NestJS con TypeScript.  
Permite crear, listar y actualizar gastos. Persistencia en memoria (no requiere base de datos).

Se siguieron patrones de diseño **DDD + Hexagonal Architecture + CQRS simplificado**.  
Se priorizó claridad, separación de responsabilidades y payloads tipados.

## Tecnologías

- Node.js
- NestJS
- TypeScript
- Swagger para documentación
- Persistencia en memoria

## Instalación

```bash
$ npm install
```

## Compilar y correr el proyecto

```bash
# development
$ npm run start

# watch mode
$ npm run start:dev
```
El servidor correrá en http://localhost:3000.

## Endpoints

| Método | Ruta          | Descripción                |
| ------ | ------------- | -------------------------- |
| GET    | /expenses     | Listar todos los gastos    |
| POST   | /expenses     | Crear un nuevo gasto       |
| PATCH  | /expenses/:id | Actualizar gasto existente |


## Documentación

Swagger disponible en: http://localhost:3000/api/docs

## Decisiones y trade-offs

Se usa DTOs para validar payloads y tipado estricto.

Se implemente datos en memoria.

CQRS simplificado: Commands para crear/editar, Queries para listar.

CORS habilitado para http://localhost:4000 (frontend).