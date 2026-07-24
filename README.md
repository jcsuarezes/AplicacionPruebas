# PruebasCompras

Aplicación web básica de compras para pruebas de pipelines CI/CD. Inspirada en la estructura de la [demo de PrestaShop](https://demo.prestashop.com/#/en/front): catálogo, login, carrito y checkout.
Hago un cambio desde ADO
## Características

- **Login**: autenticación con usuario y contraseña.
- **Carrito**: agregar y eliminar productos.
- **Checkout**: confirmación simple de pedido con dirección de envío.
- **Servidor local**: Node.js + Express.
- **Tests**: Jest para servicios de login, carrito y checkout.

## Requisitos

- Node.js 18 o superior
- npm

## Instalación y ejecución

```bash
cd C:\Repositorios\AplicacionParaPruebas
npm install
npm start
```

Abre [http://localhost:3000](http://localhost:3000) en el navegador.

### Usuarios de prueba

| Usuario | Contraseña |
|---------|------------|
| demo    | demo123    |
| admin   | admin123   |

## Scripts disponibles

| Comando         | Descripción                    |
|-----------------|--------------------------------|
| `npm start`     | Inicia el servidor en puerto 3000 |
| `npm test`      | Ejecuta pruebas unitarias Jest |
| `npm run test:watch` | Jest en modo watch      |

## Estructura del proyecto

```
src/
  app.js                 # Configuración Express
  server.js              # Punto de entrada
  data/                  # Datos en memoria
  middleware/            # Middleware de autenticación
  modules/
    login/               # Módulo de login
    cart/                # Módulo de carrito
    checkout/            # Módulo de checkout
    products/            # Catálogo de productos
public/                  # Frontend estático
tests/                   # Pruebas unitarias Jest
```

## API REST

| Método | Ruta                  | Descripción              |
|--------|-----------------------|--------------------------|
| POST   | `/api/auth/login`     | Iniciar sesión           |
| POST   | `/api/auth/logout`    | Cerrar sesión            |
| GET    | `/api/auth/me`        | Usuario actual           |
| GET    | `/api/products`       | Listar productos         |
| GET    | `/api/cart`           | Ver carrito (auth)       |
| POST   | `/api/cart/add`       | Agregar al carrito (auth)|
| DELETE | `/api/cart/:productId`| Eliminar del carrito     |
| POST   | `/api/checkout`       | Confirmar pedido (auth)  |
| GET    | `/api/health`         | Health check para CI     |

## Conectar repositorio remoto

```bash
git remote add origin <URL_DEL_REPOSITORIO>
git branch -M main
git push -u origin main
```

## CI/CD

Ejemplo de pasos en pipeline:

```bash
npm ci
npm test
npm start
```

El endpoint `/api/health` puede usarse para verificar que la aplicación responde.
