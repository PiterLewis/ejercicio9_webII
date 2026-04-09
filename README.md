# Ejercicio 9 — API Biblioteca Digital

API REST para gestión de una biblioteca digital usando **Supabase** (PostgreSQL) y **Prisma ORM**.

## Características

- Autenticación JWT con tres roles: `USER`, `LIBRARIAN`, `ADMIN`
- CRUD completo de libros con filtros y paginación
- Sistema de préstamos con control de inventario
- Reseñas con validación de elegibilidad
- Validación con **Zod**
- Documentación **Swagger**
- Tests con **Jest + Supertest**

## Instalación

```bash
cd ejercicio9_webII_SGD
npm install
```

## Configuración

```bash
cp .env.example .env
# Editar .env con tus credenciales de Supabase
```

Variables necesarias:

```
PORT=3000
DATABASE_URL=postgresql://postgres:[PASSWORD]@db.xxx.supabase.co:5432/postgres
DIRECT_URL=postgresql://postgres:[PASSWORD]@db.xxx.supabase.co:5432/postgres
JWT_SECRET=tu_clave_secreta_muy_larga_32chars
JWT_EXPIRES_IN=2h
```

## Base de datos

```bash
# Generar cliente Prisma
npm run db:generate

# Aplicar migraciones a Supabase
npm run db:migrate

# (Opcional) Sembrar datos de prueba
npm run db:seed
```

## Iniciar servidor

```bash
npm run dev      # Desarrollo con hot-reload
npm start        # Producción
```

## Tests

```bash
npm test             # Ejecutar todos los tests
npm run test:coverage # Con cobertura
```

## Documentación

Swagger UI disponible en: `http://localhost:3000/api-docs`

## Endpoints

### Auth
| Método | Ruta | Descripción | Acceso |
|--------|------|-------------|--------|
| POST | /api/auth/register | Registrar usuario | Público |
| POST | /api/auth/login | Iniciar sesión | Público |
| GET | /api/auth/me | Perfil propio | Autenticado |

### Books
| Método | Ruta | Descripción | Acceso |
|--------|------|-------------|--------|
| GET | /api/books | Listar libros (filtros, paginación) | Público |
| GET | /api/books/:id | Obtener libro | Público |
| POST | /api/books | Crear libro | Librarian/Admin |
| PUT | /api/books/:id | Actualizar libro | Librarian/Admin |
| DELETE | /api/books/:id | Eliminar libro | Admin |

### Loans
| Método | Ruta | Descripción | Acceso |
|--------|------|-------------|--------|
| GET | /api/loans | Mis préstamos | Autenticado |
| GET | /api/loans/all | Todos los préstamos | Librarian/Admin |
| POST | /api/loans | Solicitar préstamo | Autenticado |
| PUT | /api/loans/:id/return | Devolver libro | Autenticado |

### Reviews
| Método | Ruta | Descripción | Acceso |
|--------|------|-------------|--------|
| GET | /api/books/:id/reviews | Reseñas de un libro | Público |
| POST | /api/books/:id/reviews | Crear reseña | Autenticado |
| DELETE | /api/reviews/:id | Eliminar mi reseña | Autenticado |

## Reglas de negocio

- **Préstamos**: máximo 3 activos por usuario, no repetir libro, disponibilidad > 0, 14 días de duración
- **Devolución**: incrementa `available`, registra `returnDate`
- **Reseñas**: 1 por usuario por libro, solo si tiene préstamo devuelto, rating 1-5

## Estructura del proyecto

```
ejercicio9_webII_SGD/
├── prisma/
│   ├── schema.prisma
│   └── seed.js
├── src/
│   ├── app.js
│   ├── index.js
│   ├── config/prisma.js
│   ├── controllers/
│   ├── middleware/
│   ├── routes/
│   ├── schemas/
│   ├── docs/swagger.js
│   └── utils/
├── tests/
├── .env.example
├── .gitignore
├── jest.config.js
├── api.http
└── package.json
```
