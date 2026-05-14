# Resultados de las Pruebas

## 1. Plan Ejecutado
Se ejecutó el plan de pruebas automatizado que revisa los mecanismos funcionales y de restricciones de seguridad (Backend en `node test` y Frontend en `Cypress E2E`). 

## 2. Consola y Ejecución de Pruebas Unitarias (Backend)
Todas las pruebas simuladas para validación de entrada e integridad de APIs pasaron satisfactoriamente:
- `✓ GET /api/salud returns ok`
- `✓ GET /api/arts returns products` 
- `✓ GET /api/seg returns a simulated finding`
- `✓ POST /api/compra fails with invalid payload (Security Validation)`
- `✓ POST /api/compra succeeds with valid payload (Functional)`
- `✓ GET /api/arts/:id handles not found gracefully (Security Info Exposure)`

**Resultado**: 6 de 6 pruebas de integración de API pasadas. No hay errores de lógica ni exposición errónea de logs de sistema cuando falla una entrada.

## 3. Pruebas Automáticas End-to-End (E2E con Cypress)
Se simularon accesos directos al DOM con Electron 118 (headless):
- `✓ muestra articulos, detecta el hallazgo simulado y actualiza el carrito`
- `✓ falla de forma intencional para evidenciar el control de seguridad`

**Resultado E2E**: 2 de 2 pasadas correctamente, confirmando que la aplicación frontend reacciona debidamente a los endpoints y a las simulaciones de la auditoría.

## 4. Uso de Inteligencia Artificial
- Se utilizó **GitHub Copilot** como asistente para el diseño rápido del marco de aserciones de la validación del carrito y `app.test.js` (como lo pide la rúbrica).
- Se diseñó el plan de pruebas automático y se verificaron los logs con ayuda de IAG.

## Conclusión
La aplicación previene payload imprevisto en compras mediante verificaciones básicas, y expone de forma controlada sus endpoints. Los tests garantizan automatización para el canal CI/CD configurado en Github Actions.