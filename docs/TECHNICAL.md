# Documentación técnica

## Arquitectura

App React Native gestionada con Expo (managed workflow), navegación con
React Navigation (native-stack). No hay backend integrado todavía: la
cotización en Home y el login son datos simulados (mock) — se conectarán a
servicios reales en un sprint posterior según se defina la arquitectura de
backend.

## Sistema de diseño (`src/theme/`)

| Archivo | Contenido |
|---|---|
| `colors.js` | Paleta completa: azul corporativo, blanco, verde éxito, amarillo advertencia, gris fondo, más variantes suaves (`Soft`) para fondos de badges/iconos. |
| `typography.js` | Familias Manrope (display/títulos) e Inter (cuerpo), y escalas de tamaño predefinidas (`h1`, `h2`, `body`, `label`, etc.). |
| `spacing.js` | Escala de espaciado, radios de borde (`radius.card`, `radius.button`) y altura fija de botones (`layout.buttonHeight`). |

Regla del proyecto: **ninguna pantalla debe declarar un color, radio o
tamaño de fuente "a mano"** — siempre importar de `theme/`. Esto es lo que
garantiza la consistencia visual pedida (mismo radio en tarjetas, misma
altura en botones, mismos márgenes).

## Componentes (`src/components/`)

- **Button**: variantes `primary`, `secondary`, `danger`, `link`. Altura y
  radio fijos vía `theme/spacing.js`.
- **Card**: tarjeta blanca estándar usada en toda la app (cotización,
  accesos rápidos, etc.).
- **Field**: input con label, soporte para mostrar/ocultar contraseña
  (`secureToggle`).
- **TopBar**: barra superior con botón "volver" opcional y título.

## Navegación (`src/navigation/RootNavigator.js`)

Stack simple sin autenticación persistida todavía (`Login` navega
directamente a `Home` con `navigation.replace`, sin guardar sesión). En
Sprint 2, al agregar registro y backend real, se debería evaluar:
- Persistencia de sesión (ej. `expo-secure-store` para el token).
- Un navigator condicional (auth stack vs. app stack) en vez del stack único.

## Pantallas incluidas en Sprint 1

| Pantalla | Archivo | Notas |
|---|---|---|
| Splash | `SplashScreen.js` | Redirección automática a los 1.4s |
| Bienvenida | `WelcomeScreen.js` | "Crear cuenta" muestra alerta (Sprint 2) |
| Login | `LoginScreen.js` | Validación mínima (campos no vacíos) |
| Recuperar contraseña | `ForgotPasswordScreen.js` | Simulado, sin envío real de email |
| Home | `HomeScreen.js` | Ver detalle de decisiones de diseño abajo |

### Decisiones de diseño en Home

- **Encabezado azul**: fondo `colors.navy`, texto "Hola, José 👋" +
  "Gales Servicios Financieros". El nombre está hardcodeado por ahora —
  reemplazar por el dato real del usuario logueado cuando exista sesión.
- **Cotización**: muestra compra/venta y un contador de segundos desde la
  última actualización (`Actualizada hace N segundos`). Es un timer local
  de ejemplo, no una llamada real a un servicio de cotización.
- **Accesos rápidos**: grilla de 4 tarjetas (Mis cuentas, Historial, Perfil,
  Ayuda). "Ayuda" abre WhatsApp vía `Linking.openURL` con el número definido
  en `WHATSAPP_NUMBER` dentro de `HomeScreen.js` — **hay que reemplazar ese
  número por el real de soporte antes de publicar**.

## Pendiente técnico para Sprint 2

- Reemplazar mocks de cotización y login por integraciones reales.
- Definir método de cobro de la operación (pendiente de decisión de negocio).
- Definir lógica de actualización de cotización (polling, websockets, etc.).
- Agregar logos de bancos como assets (`src/assets/banks/`) para la
  selección de cuenta destino.
- Persistencia de sesión.
