# Monolito Demo

Aplicación Node.js tipo monolito con autenticación, órdenes y notificaciones usando Express y LowDB.

## Requisitos
- Node.js 18+
- Docker (opcional)

## Instalación local
```bash
npm install
```

## Variables de entorno
Crea un archivo `.env` con:
```
PORT=3000
JWT_SECRET=supersecret
```

## Uso local
```bash
npm start
# o
node server.js
```

## Uso con Docker
```bash
docker build -t monolito-app .
docker run -p 3000:3000 --env-file .env monolito-app
```

## Endpoints principales

### Registro
```bash
curl -X POST http://localhost:3000/register \
  -H "Content-Type: application/json" \
  -d '{"username":"jose","password":"1234"}'
```

### Login
```bash
curl -X POST http://localhost:3000/login \
  -H "Content-Type: application/json" \
  -d '{"username":"jose","password":"1234"}'
```

### Crear orden (requiere token)
```bash
curl -X POST http://localhost:3000/orders \
  -H "Authorization: Bearer TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"product":"Laptop"}'
```

### Ver notificaciones (requiere token)
```bash
curl -X GET http://localhost:3000/notifications \
  -H "Authorization: Bearer TOKEN"
```

## Notas
- Cambia `TOKEN` por el token JWT recibido al hacer login.
- Los datos se almacenan en `db.json`.




