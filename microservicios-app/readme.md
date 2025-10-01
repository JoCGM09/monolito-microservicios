# Microservicios Demo

Este proyecto es una demo de arquitectura de microservicios con Node.js, Express, RabbitMQ y Docker Compose.

## Servicios incluidos
- **auth-service**: Registro, login y validación de usuarios (JWT).
- **orders-service**: Creación de órdenes y publicación de eventos en RabbitMQ.
- **notifications-service**: Consumo de eventos desde RabbitMQ y almacenamiento de notificaciones.
- **RabbitMQ**: Broker de mensajería (UI en http://localhost:15672, user/pass: guest/guest).

## Levantar todos los servicios

```bash
docker-compose up --build
```

## Flujo de uso

1. **Registrar usuario:**
   ```bash
   curl -X POST http://localhost:4001/register \
     -H "Content-Type: application/json" \
     -d '{"username":"jose","password":"1234"}'
   ```

2. **Login y obtener token:**
   ```bash
   curl -X POST http://localhost:4001/login \
     -H "Content-Type: application/json" \
     -d '{"username":"jose","password":"1234"}'
   ```
   Guarda el token JWT recibido.

3. **Crear orden (orders → publica evento en RabbitMQ):**
   ```bash
   curl -X POST http://localhost:4002/orders \
     -H "Authorization: Bearer TOKEN" \
     -H "Content-Type: application/json" \
     -d '{"product":"Laptop"}'
   ```
   Reemplaza `TOKEN` por el JWT recibido en el login.

4. **Ver notificaciones (consumidas desde RabbitMQ):**
   ```bash
   curl -X GET http://localhost:4003/notifications
   ```

## Notas útiles
- Los datos de cada microservicio se almacenan en su propio archivo `db.json`.
- Si necesitas reiniciar los datos, borra los archivos `db.json` de cada servicio.
- Puedes monitorear los mensajes en RabbitMQ desde la UI: http://localhost:15672
- Si cambias dependencias, recuerda reconstruir la imagen correspondiente.

---

¿Problemas? Asegúrate de tener los archivos `package.json` y `package-lock.json` en cada microservicio y ejecuta `npm install` antes de construir las imágenes.