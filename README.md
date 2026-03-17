# DevShowcase

Sistema para publicar un perfil profesional, un catálogo de proyectos y un canal de contacto en una sola aplicación. La parte pública sirve como punto de entrada único (quién eres, qué has hecho, cómo te contactan); la parte privada permite actualizar el contenido y revisar los mensajes entrantes sin tocar código ni usar un CMS externo.

---

## Qué hace el producto

DevShowcase une en un solo sitio la **página de presentación**, el **listado de proyectos** y el **formulario de contacto**. Quien visita ve la información que tú configuras (perfil, stack, enlaces) y los proyectos que decidas publicar; puede enviar un mensaje que queda guardado en la base de datos. Tú entras a un **panel de administración** con usuario y contraseña: ahí creas o editas proyectos, los publicas o despublicas, y consultas los mensajes recibidos (con opción de marcarlos como leídos). Todo se sostiene con una **API REST** que el frontend consume; el panel usa la misma API con autenticación por token.

---

## Tecnologías y librerías

### Backend (Java / Spring Boot)

| Tecnología / librería | Problema que resuelve |
|------------------------|------------------------|
| **Java 17** | Base estable y LTS para el backend, con buen soporte en contenedores y CI. |
| **Spring Boot 3** | Arranque rápido, configuración por convención, servidor embebido y ecosistema (Web, Security, Data) integrado. |
| **Spring Web** | Exponer endpoints REST y manejar JSON (serialización, binding, validación). |
| **Spring Security** | Autenticación y autorización: proteger rutas de admin y delegar la lógica de login. |
| **Spring Data JPA** | Acceso a datos con repositorios, evitando SQL a mano y unificando modelo de dominio. |
| **Spring Validation** | Validar DTOs (email, longitud, obligatoriedad) antes de llegar a la lógica de negocio. |
| **H2** | Base de datos en memoria para desarrollo y tests sin instalar nada. |
| **PostgreSQL (driver)** | Base de datos para producción (persistencia real, múltiples conexiones). |
| **JJWT (jjwt-api, jjwt-impl, jjwt-jackson)** | Generar y validar tokens JWT para sesiones stateless en el panel admin. |
| **Lombok** | Reducir boilerplate (getters, setters, builders) en entidades y DTOs. |

### Frontend (React / TypeScript)

| Tecnología / librería | Problema que resuelve |
|------------------------|------------------------|
| **React 18** | Interfaz componentizada, estado local y composición para las páginas (inicio, proyectos, contacto, admin). |
| **TypeScript** | Tipado estático para contratos con la API, menos errores en tiempo de desarrollo. |
| **Vite** | Build y dev server rápidos, HMR y soporte nativo para ES modules y TypeScript. |
| **React Router (react-router-dom)** | Navegación client-side entre Inicio, Proyectos, Contacto y Admin sin recargar la página. |

### DevOps e infraestructura

| Tecnología / librería | Problema que resuelve |
|------------------------|------------------------|
| **Docker** | Empaquetar backend (JAR) y frontend (build estático) en imágenes reproducibles. |
| **Docker Compose** | Orquestar backend, frontend (nginx) y PostgreSQL en un solo comando para entorno local o demo. |
| **Nginx (en imagen frontend)** | Servir el SPA y hacer proxy de `/api` al backend para CORS y despliegue unificado. |
| **GitHub Actions (CI)** | Verificar en cada push que el backend compila y pasa tests y que el frontend construye sin errores. |

---

## Estructura del proyecto

```
fullstack-portal/
├── backend/          # API Spring Boot (DevShowcase)
│   ├── src/
│   │   └── main/java/com/fullstack/portal/
│   │       ├── config/      # Security, CORS, DataLoader
│   │       ├── controller/  # REST (público + admin)
│   │       ├── dto/
│   │       ├── entity/
│   │       ├── repository/
│   │       ├── security/    # JWT filter, JwtService
│   │       └── service/
│   └── pom.xml
├── frontend/         # SPA React + Vite (DevShowcase)
│   └── src/
├── docker-compose.yml
└── README.md
```

---

## Cómo ejecutarlo

### Desarrollo local

1. **Backend** (puerto 8080):

   ```bash
   cd backend
   mvn spring-boot:run
   ```
   (Requiere Maven instalado.) Por defecto usa H2 en memoria.

2. **Frontend** (puerto 5173):

   ```bash
   cd frontend
   npm install
   npm run dev
   ```
   El proxy de Vite redirige `/api` al backend.

3. **Credenciales admin**: `admin` / `admin` (cambiar en producción).

### Con Docker

```bash
docker compose up -d
```

- Sitio (frontend + proxy API): http://localhost  
- API directa: http://localhost:8080/api  
- PostgreSQL: puerto 5432 (usuario/DB: `portal`).

---

## API

| Método | Ruta | Descripción |
|--------|------|-------------|
| GET | `/api/profile` | Perfil público (nombre, título, bio, etc.) |
| GET | `/api/projects` | Listado de proyectos publicados |
| POST | `/api/contact` | Envío de mensaje de contacto |
| POST | `/api/auth/login` | Login (devuelve JWT) |
| GET / POST / PUT / DELETE | `/api/admin/projects` | CRUD proyectos (requiere JWT) |
| GET | `/api/admin/contact` | Listado de mensajes (requiere JWT) |

---

## Configuración

- **Backend**: `backend/src/main/resources/application.yml` (perfil, CORS, JWT, DB).
- **Perfil público**: propiedades `app.profile.*` en `application.yml` o variables de entorno.
- **Producción**: perfil `prod` con PostgreSQL; definir `DB_*` y `JWT_SECRET`.

---

## Subir a GitHub

```bash
git init
git add .
git commit -m "feat: DevShowcase - portal full stack Spring Boot + React"
git branch -M main
git remote add origin https://github.com/TU_USUARIO/TU_REPO.git
git push -u origin main
```

## Flujo de trabajo (Git Flow)

- **`main`**: estable (release).
- **`develop`**: integración.
- **`feature/*`**: nuevas features → PR a `develop`.
- **`hotfix/*`**: fixes urgentes desde `main`.

### CI/CD

- **CI**: corre en pushes/PRs a `develop` y `main` (build backend + build frontend).
- **CD**: en pushes a `main` y tags `v*` publica imágenes en **GHCR**:
  - `ghcr.io/<owner>/<repo>/backend`
  - `ghcr.io/<owner>/<repo>/frontend`

---

## Licencia

MIT.
