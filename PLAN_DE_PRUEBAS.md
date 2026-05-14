# Plan de Pruebas Automáticas

## 1. Alcance
Validar las funcionalidades principales y controles de seguridad de la Tienda Virtual (Backend y Frontend), enfocado en la integridad de la compra y control de entradas.

## 2. Tipos de Pruebas
### 2.1 Pruebas Funcionales (Backend y Frontend)
- **API `GET /api/arts`**: Debería devolver la lista de artículos correctamente.
- **API `POST /api/compra`**: Creación exitosa de compra con datos correctos.
- **E2E (Frontend)**: Agregar productos al carrito y visualización de cambios en tiempo real en la UI.

### 2.2 Pruebas de Seguridad (Backend)
- **API `POST /api/compra` (Validation)**: Envío de payload inválido o sin productos debería ser rechazado (`400 Bad Request`). Simulación de protección de datos insuficientes.
- **API `GET /api/arts/:id`**: Búsquedas de productos no existentes deben regresar un estado `404 Not Found` en lugar de exponer errores de base de datos o stack traces.
- **Auditoría simulada**: Validación del endpoint centinela (`/api/seg`) que confirma hallazgos de seguridad (severidad: medium).

## 3. Herramientas Recomendadas y Utilizadas
- **Backend API**: Node Test Runner + supertest (Rápido, integrado y libre de dependencias pesadas).
- **Frontend E2E**: Cypress (Simula interacción real del usuario con DOM y flujos de red).
- **IAG**: Asistente de IA (GitHub Copilot) para generación rápida de casos y aserciones.

## 4. Estrategia de Ejecución
1. Codificar casos nuevos en la suite unitaria/integración de API (`app.test.js`).
2. Levantar la aplicación con Docker Compose.
3. Ejecutar las pruebas en línea de comando (`npm test`) y capturar las salidas.
4. Generar el reporte con las conclusiones en `RESULTADOS_PRUEBAS.md`.