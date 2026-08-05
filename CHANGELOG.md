# Changelog

Todas las versiones y cambios notables de Gales Empresarial se documentan acá.

## [Sprint 1] - 2026-08-04

### Agregado
- Estructura inicial del proyecto (Expo + React Native).
- Sistema de diseño: colores, tipografía (Manrope/Inter) y espaciado centralizados en `src/theme/`.
- Navegación con React Navigation (native-stack).
- Componentes base: `Button`, `Card`, `Field`, `TopBar`.
- Pantalla **Splash** con animación de carga y redirección automática.
- Pantalla **Bienvenida** con opciones de iniciar sesión / crear cuenta.
- Pantalla **Login** con documento de identidad y contraseña (mostrar/ocultar).
- Pantalla **Recuperar contraseña** con flujo de envío de enlace por correo.
- Pantalla **Home** con:
  - Encabezado azul "Hola, [nombre] / Gales Servicios Financieros".
  - Cotización compra/venta USD con indicador de última actualización.
  - Botón "Nueva operación".
  - 4 accesos rápidos: Mis cuentas, Historial, Perfil y Ayuda (WhatsApp).
- Documentación técnica, README y Roadmap.

### Notas de diseño
- Se adoptó el estilo de referencia validado por el equipo (tarjetas blancas
  uniformes, header azul corporativo, botones de altura fija) como estándar
  visual del proyecto.
- Textos ajustados a un tono más natural y directo hacia el cliente:
  "Moneda a cambiar", "Importe", "Recibirás" (se aplicarán en Sprint 2 al
  construir el flujo de operación).
