# 🌌 OpticFlow 2026 | Visual Asset Explorer

[![Live Demo](https://img.shields.io/badge/DEMO-LIVE-00f3ff?style=for-the-badge&logo=netlify)](https://opticflow-app.netlify.app)
[![Next.js](https://img.shields.io/badge/Next.js-15-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-38bdf8?style=for-the-badge&logo=tailwind-css)](https://tailwindcss.com/)

**OpticFlow 2026** es una plataforma de vanguardia para la exploración y gestión de activos visuales. Desarrollada con un enfoque en el rendimiento y la estética "Cyber-Minimalist", permite a los usuarios buscar y descargar imágenes en alta resolución mediante una integración robusta con la API de Unsplash.

🔗 **Acceso a la plataforma:** [https://opticflow-by-dj.netlify.app/](https://opticflow-by-dj.netlify.app/)

---

## 🚀 Arquitectura y Funcionalidades

- **Diseño Responsivo Pro:** Implementación de un grid adaptativo (1 a 4 columnas) utilizando utilidades nativas de Tailwind CSS.
- **Renderizado Híbrido:** Uso estratégico de `Client Components` dentro de un contenedor `Suspense` para permitir la exportación estática (`output: export`) manteniendo la funcionalidad de búsqueda dinámica.
- **Sistema de Descarga Local:** Función de descarga integrada que procesa las imágenes como `Blobs` para forzar la descarga directa en el dispositivo del usuario.
- **Estética de Alta Fidelidad:** Interfaz optimizada con efectos de `text-shadow` (glow) y tipografías sans-serif modernas para eliminar el "look de los 90".

## 🛠️ Stack Tecnológico

* **Framework:** [Next.js 15](https://nextjs.org/) (App Router).
* **Lenguaje:** TypeScript.
* **Estilos:** Tailwind CSS.
* **API:** Unsplash API (Developer Program).
* **Hosting:** Netlify (Static Export Mode).

## 📦 Instalación y Desarrollo

1.  **Clonar:** `git clone https://github.com/tu-usuario/opticflow.git`
2.  **Dependencias:** `npm install`
3.  **Configuración:** Crear `.env.local` con la clave `NEXT_PUBLIC_UNSPLASH_ACCESS_KEY`.
4.  **Ejecutar:** `npm run dev`

## 🏗️ Proceso de Despliegue

El proyecto está configurado para despliegue estático. Para actualizar la versión en vivo:

```bash
npm run build