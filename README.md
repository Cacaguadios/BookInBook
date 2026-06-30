# BookInBook

BookInBook es una aplicación web para intercambio de libros entre usuarios.
Permite registrarse, iniciar sesión, publicar libros, ver detalles, gestionar
intercambios y comunicarse dentro de la plataforma.

## Tecnologías

- Angular 19
- TypeScript
- RxJS
- Angular Router
- Angular HttpClient + interceptor de autenticación
- ngx-toastr para notificaciones

## Funcionalidades principales

- Registro e inicio de sesión
- Recuperación de contraseña
- Feed/Home con contenido principal
- Creación y gestión de libros
- Vista de detalle de libro
- Módulo de intercambios
- Mensajería entre usuarios
- Notificaciones
- Ajustes de perfil y configuración

## Requisitos

- Node.js 18 o superior
- npm 9 o superior
- Backend disponible en local para autenticación y datos

## Configuración de entorno

Las variables de entorno se encuentran en `src/environments/environments.ts`:

```ts
export const environment = {
	production: false,
	apiUrl: 'http://127.0.0.1:8000/api',
	wsUrl: 'ws://127.0.0.1:8000/ws'
};
```

Si tu backend corre en otra URL o puerto, actualiza esos valores.

## Instalación

```bash
npm install
```

## Ejecución en desarrollo

```bash
npm start
```

La app estará disponible en:

```text
http://localhost:4200
```

## Rutas principales

- `/` o `/login`: inicio de sesión
- `/register`: registro
- `/home`: pantalla principal
- `/misLibros`: gestión de libros del usuario
- `/crearLibro`: publicación de libro
- `/detallesLibro/:id`: detalle de un libro
- `/intercambios`: seguimiento de intercambios
- `/mensajes`: mensajería
- `/notificaciones`: centro de notificaciones
- `/ajustes`: ajustes de cuenta

## Scripts útiles

- `npm start`: levanta el servidor de desarrollo
- `npm test`: ejecuta pruebas unitarias
- `npm run build`: genera build de producción

## Estructura del proyecto

```text
src/
	app/
		components/       # Componentes reutilizables (ej: navbar)
		pages/            # Vistas principales de la aplicación
		services/         # Servicios de API y estado
		interceptors/     # Interceptores HTTP (auth)
	assets/             # Recursos estáticos (imágenes, iconos, js)
	environments/       # Configuración por entorno
```

## Estado del proyecto

Proyecto en desarrollo activo. Se recomienda ejecutar backend y frontend en
paralelo para probar todas las funcionalidades.
