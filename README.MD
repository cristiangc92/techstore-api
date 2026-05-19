# TechStore API

Backend de e-commerce con integración de pagos via MercadoPago.

## 🛠️ Stack

- Node.js + Express
- MercadoPago SDK
- Deploy: Railway

## 🚀 URL de producción

```
https://techstore-api-production-4372.up.railway.app
```

## ⚙️ Correr en local

1. Clonar el repositorio
2. Instalar dependencias

```bash
npm install
```

3. Crear `.env`:

```
MP_ACCESS_TOKEN=tu_access_token
PORT=3001
FRONTEND_URL=http://localhost:5173
```

4. Levantar el servidor

```bash
npm run dev
```

## 📡 Endpoints

| Método | Endpoint | Descripción |
|---|---|---|
| POST | /api/payment/create-preference | Crea preferencia de pago en MercadoPago |