# Gestión Finanzas

Aplicación web de gestión de finanzas personales: permite llevar el control de bancos/cuentas, ingresos y gastos por categorías, presupuestos, objetivos de ahorro (incluido un fondo de emergencia) e inversiones.

> **Estado del proyecto:** en desarrollo (fase inicial). El modelo de datos del backend está definido; la API y la interfaz de usuario aún no están implementadas.

## Tecnologías

| Capa | Tecnología |
|------|------------|
| Backend | Laravel 13 (PHP 8.4 con Apache) |
| Frontend | React 19 + Vite 8 |
| Base de datos | MySQL 8.4 |
| Entorno | Docker / Docker Compose |
| Calidad | ESLint (frontend), PHPUnit y Laravel Pint (backend) |

## Estructura del repositorio

```
gestion_finanzas/
├── backend/
│   ├── Dockerfile              # Imagen PHP 8.4 + Apache + extensiones
│   ├── compose.yaml            # Orquesta backend, base de datos y frontend
│   ├── docker/apache/          # Configuración del VirtualHost (DocumentRoot en /public)
│   └── app/                    # Aplicación Laravel
│       ├── app/Models/         # Modelos Eloquent
│       ├── database/migrations # Esquema de la base de datos
│       └── routes/web.php      # Rutas (por ahora solo de prueba)
└── frontend/                   # Aplicación React + Vite
    ├── Dockerfile
    └── src/
```

## Puesta en marcha (Docker)

Requisitos: Docker y Docker Compose.

1. Clonar el repositorio:
   ```bash
   git clone https://github.com/saimonfiles06/gestion_finanzas.git
   cd gestion_finanzas/backend
   ```
2. Crear el fichero de entorno del backend:
   ```bash
   cp app/.env.example app/.env
   ```
3. Levantar los servicios:
   ```bash
   docker compose up -d --build
   ```
4. Instalar dependencias y preparar Laravel (primera vez):
   ```bash
   docker exec -it backend composer install
   docker exec -it backend php artisan key:generate
   docker exec -it backend php artisan migrate
   ```

### Servicios y puertos

| Servicio | Contenedor | URL / Puerto |
|----------|------------|--------------|
| Backend (Laravel + Apache) | `backend` | http://127.0.0.1:8080 |
| Base de datos (MySQL) | `bbdd` | interna (3306, no expuesta) |
| Frontend (React + Vite) | `frontend` | http://127.0.0.1:5173 |

- El frontend reenvía al backend las peticiones que empiezan por `/api` (proxy de Vite, variable `API_DESTINO`).
- Para exponer el frontend en otra IP: `IP_FRONTEND=0.0.0.0 docker compose up -d`.
- Comprobación rápida del backend: http://127.0.0.1:8080/prueba devuelve un JSON con `estado: OK`.

## Modelo de datos

Todas las entidades pertenecen a un usuario (`user_id`) y se eliminan en cascada con él.

| Tabla | Descripción |
|-------|-------------|
| `users` | Usuarios (email único, contraseña, `preferencia_modo`: claro/oscuro) |
| `bancos` | Cuentas bancarias: saldo y fecha inicial, permisos de ingresos/gastos, borrado lógico (`eliminado`). Nombre único por usuario |
| `categorias` | Categorías de tipo `ingreso` o `gasto` |
| `registros` | Ingresos y gastos asociados a un banco y una categoría |
| `movimientos_bancos` | Movimientos de cada banco: `ingreso`, `gasto`, `traspaso_entrada`, `traspaso_salida`; opcionalmente vinculados a un registro |
| `presupuestos` | Límite por categoría y periodo (`mensual`/`anual`); único por usuario + categoría + periodo |
| `objetivos` | Objetivos de ahorro: cantidad objetivo, fecha límite opcional, saldo actual, marca de fondo de emergencia |
| `aportaciones_objetivos` | Aportaciones a un objetivo desde un banco |
| `inversiones` | Inversiones asociadas a un banco |

Los importes se guardan como `decimal(15,2)`.

## Estado actual

- [x] Entorno Docker (backend, MySQL y frontend)
- [x] Migraciones y modelos Eloquent con sus relaciones
- [x] Proxy `/api` del frontend hacia el backend
- [ ] Autenticación de usuarios
- [ ] API REST (controladores, validaciones y rutas `/api`)
- [ ] Seeders con datos de ejemplo
- [ ] Interfaz de usuario en React (el frontend sigue con la plantilla por defecto de Vite)
- [ ] Tests
- [ ] Documentación de la API
