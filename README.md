# PULSO

Prototipo funcional (PWA) de **PULSO**, herramienta preventiva y voluntaria de bienestar para el personal asistencial, administrativo y de soporte del Instituto Nacional de Salud del Niño San Borja.

PULSO no diagnostica, no reemplaza la atención profesional y no sustituye al programa institucional SANARTE. Funciona como puerta de acceso, orientación y personalización.

Propuesta del equipo AURA — Hackatón en Salud, Desafío 6.

## Cómo ejecutar

Requisitos: Node.js 20 o superior.

```bash
cd pulso
npm install
npm run dev
```

Abre la URL que muestre Vite (por lo general `http://localhost:5173`) en el navegador. En el teléfono, usa la misma red e ingresa la IP local que Vite indique, o instala la PWA desde el menú del navegador.

```bash
npm run build
npm run preview
```

## Navegación

Barra inferior con cuatro sectores:

1. **Inicio** — check-in, Para ti hoy, Dato de bienestar, Mi planta, Conoce SANARTE
2. **Mi Pausa** — catálogo completo de microactividades PULSO, recomendaciones y favoritas
3. **Comunidad** — participación anónima, aviso de privacidad, reporte y Necesito ayuda
4. **Mi avance** — planta, recorrido, emociones, hallazgos y logros

El **Perfil** se abre desde el avatar. **Apoyo y orientación** es una subpantalla transversal.

## Datos

El prototipo guarda la información en `localStorage` de este dispositivo. Usa datos ficticios. No cargues datos reales de trabajadores.

Horarios, cupos, teléfonos y responsables de SANARTE o de derivación aparecen como **pendientes de validación institucional**. No se inventan.

## Documentos de origen

La implementación sigue, en este orden:

1. Correcciones y mejoras de PULSO (estructura de cuatro sectores)
2. Especificación de software
3. Normas y condiciones
4. Informe técnico de la propuesta
5. Aportes de Enfermería, Nutrición (NutriAcción) y Trabajo Social
