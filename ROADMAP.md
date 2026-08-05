# Roadmap — Gales Empresarial

## ✅ Sprint 1 (actual)
- Estructura del proyecto y sistema de diseño.
- Navegación base.
- Splash, Bienvenida, Login, Recuperar contraseña, Home.

## 🔜 Sprint 2
- **Registro de usuarios** (4 pasos: datos personales, contacto, información
  financiera, verificación de identidad con fotos de cédula).
- Verificación de correo y pantalla de registro completado.
- **Flujo de operación completo**:
  - Selección de tipo de operación (comprar / vender).
  - Ingreso de importe ("Moneda a cambiar", "Importe", "Recibirás").
  - Simulación de cotización con countdown.
  - Selección / alta de cuenta bancaria destino, **con logos de bancos**
    (Santander, BROU, Itaú, BBVA, Scotiabank, etc.) en lugar de solo texto.
  - Confirmación de operación e instrucciones de pago.
  - Pantalla "procesando operación" con mensaje tranquilizador explicando
    que se está verificando la transferencia.
- Historial de operaciones y detalle/comprobante.
- Mis cuentas (alta, edición, listado).
- Perfil de usuario.
- Notificaciones.

## 🔮 Sprint 3+ (a definir)
- Panel de operador (verificación manual de transferencias).
- Panel de administrador (dashboard, estadísticas, clientes).
- Definición de método de cobro de la operación.
- Lógica de actualización de cotización en tiempo real (fuente de datos).

## Principio de consistencia (aplica a todos los sprints)
Cada pantalla nueva debe responder "sí" a: *¿parece parte de esta misma
aplicación?* Mismo radio de tarjetas, misma altura de botones, mismos
tamaños de título, mismos márgenes. Los tokens en `src/theme/` son la
única fuente de verdad para estos valores.
