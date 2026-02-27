# QRLibre - Generador de Código QR Gratis

Un generador de códigos QR profesional, estático, sin caducidad y completamente gratuito. Construido con Next.js, TypeScript y TailwindCSS.

![QRLibre Preview](./public/preview-qrlibre.png) *(Puedes añadir una captura aquí en el futuro)*

## 🎯 Características Principales
- **Generador Universal:** Crea códigos QR estáticos para URLs, Texto libre, WiFi y WhatsApp.
- **Sin Caducidad:** Los códigos son estáticos y nunca dejan de funcionar.
- **Privacidad First:** No usamos redirecciones, no almacenamos datos y no requerimos registro.
- **Alta Calidad:** Descargas disponibles en formato PNG o SVG (vectorial).
- **Personalizable:** Cambia el color del QR y el color de fondo en tiempo real.
- **Modo Oscuro:** Soporte nativo para light/dark mode.
- **Internacionalización:** Preparado para múltiples idiomas (Español/Inglés).
- **Optimizado para SEO:** Contenido educativo rico y estructura de páginas semántica.
- **Monetización Preparada:** Espacios (AdBanners) listos para integrar Google AdSense.

## 🛠 Tecnologías Utilizadas
- **Framework:** Next.js 15 (App Router)
- **Lenguaje:** TypeScript
- **Estilos:** TailwindCSS 4
- **Generación QR:** `qrcode` (npm)
- **Iconos:** `lucide-react`
- **Temas:** `next-themes`

## 🚀 Guía de Instalación y Uso Local

Sigue estos pasos para correr el proyecto en tu entorno local:

1. **Instalar dependencias:**
   ```bash
   npm install
   ```

2. **Levantar el servidor de desarrollo:**
   ```bash
   npm run dev
   ```
   *El sitio estará disponible en [http://localhost:3000](http://localhost:3000)*

3. **Construir para Producción (Build):**
   ```bash
   npm run build
   ```

4. **Probar la versión de Producción localmente:**
   ```bash
   npm run start
   ```

## 🌍 Despliegue (Deploy)

QRLibre está optimizado para ser desplegado fácilmente en plataformas modernas. 

### En Vercel (Recomendado)
Vercel es la plataforma nativa para aplicaciones Next.js.
1. Sube este repositorio a GitHub.
2. Inicia sesión en [Vercel](https://vercel.com/) y haz clic en "Add New Project".
3. Importa el repositorio de QRLibre.
4. El framework preset (Next.js) y los comandos de build se detectarán automáticamente.
5. Haz clic en "Deploy". 

### En Render (Modo Gratuito)
1. Sube este repositorio a GitHub.
2. Crea un nuevo "Web Service" en [Render](https://render.com/).
3. Conecta tu cuenta de GitHub y selecciona el repositorio de QRLibre.
4. Configuración:
   - Environment: `Node`
   - Build Command: `npm install && npm run build`
   - Start Command: `npm run start`
5. Haz clic en "Create Web Service".

## 💰 Activación de Anuncios (AdSense)
Los espacios para anuncios ya están diseñados en los componentes `<AdBanner />`.
Para activar los anuncios reales en producción:
1. Dirígete a `src/components/ads/AdBanner.tsx`.
2. Sustituye el rectángulo gris de previsualización por el código/script proporcionado por tu cuenta de Google AdSense o red de anuncios elegida.

## 🤝 Contribución
Si deseas añadir nuevos tipos de códigos QR (Instagram, Maps, vCard, etc.), puedes hacerlo expandiendo el tipo `QRType` en `src/lib/qr-utils.ts` y añadiendo las interfaces correspondientes en `src/components/qr/QRForm.tsx`.
