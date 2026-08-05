# Gales Empresarial

App móvil de Gales Servicios Financieros para operaciones de cambio USD ↔ UYU,
pensada inicialmente para empleados de la empresa con potencial de expansión
a clientes externos.

## Stack

- **React Native + Expo** (SDK 51)
- **React Navigation** (native-stack) para la navegación
- **@expo-google-fonts** (Manrope + Inter) para tipografía
- **lucide-react-native** para iconografía

## Cómo correr el proyecto

1. Instalar dependencias:
   ```bash
   npm install
   ```
2. Iniciar el servidor de desarrollo de Expo:
   ```bash
   npx expo start
   ```
3. Escanear el código QR con la app **Expo Go** (Android/iOS) para verlo en tu
   teléfono, o presionar `a` / `i` en la terminal para abrir un emulador.

## Estructura del proyecto

```
GalesEmpresarial/
├── App.js                     # Punto de entrada, carga de fuentes
├── app.json                   # Configuración de Expo
├── src/
│   ├── theme/                 # Colores, tipografía y espaciado (sistema de diseño)
│   ├── navigation/             # Stack de navegación
│   ├── components/             # Componentes reutilizables (Button, Card, Field, TopBar)
│   └── screens/                 # Pantallas de la app
├── docs/
│   └── TECHNICAL.md            # Documentación técnica detallada
├── CHANGELOG.md
└── ROADMAP.md
```

## Sistema de diseño

Todos los estilos (colores, radios de borde, alturas de botones, tipografía)
están centralizados en `src/theme/`. **No hardcodear valores de color o
espaciado directamente en las pantallas** — importar siempre desde `theme/`
para mantener la consistencia visual definida como estándar del proyecto.

## Sprint actual: Sprint 1

Incluye: Splash, Bienvenida, Login, Recuperar contraseña y Home.
Ver `ROADMAP.md` para el detalle de lo que viene en el Sprint 2.
