# MARRMEX PRINT MX — Landing Page

Landing page responsiva y orientada a conversión para **MARRMEX PRINT MX**, negocio de productos personalizados por sublimación en Heroica Ciudad de Huajuapan de León, Oaxaca.

## Estructura del proyecto

- `src/config/site.ts`: Número de WhatsApp, horarios, ubicación y enlaces de redes sociales.
- `src/data/products.ts`: Catálogo de productos, precios, especificaciones y rutas de imágenes.
- `src/components/Navbar.tsx`: Barra de navegación fija superior.
- `src/components/Hero.tsx`: Portada principal con llamados a la acción.
- `src/components/CatalogSection.tsx` & `ProductCard.tsx`: Catálogo filtrable y banner de mayoreo.
- `src/components/OrderModal.tsx`: Modal interactivo de personalización, cálculo automático en MXN y envío precargado a WhatsApp.
- `src/components/HowToBuySection.tsx`: Guía rápida en 3 pasos.
- `src/components/ShippingSection.tsx`: Opciones de entrega local, Oaxaca/Puebla y envíos nacionales.
- `src/components/Footer.tsx`: Información de contacto y derechos reservados.

## Configuración rápida antes de publicar

1. **WhatsApp y redes sociales**: Ya están configurados en `src/config/site.ts` (`221 327 6563`, Facebook e Instagram). Puedes editarlos ahí si en algún momento cambian.
2. **Fotos reales (opcional)**: Puedes colocar tus propias fotos dentro de `public/images/` y cambiar la propiedad `imageSrc` de cada producto en `src/data/products.ts` (por ejemplo `'/images/taza-normal.jpg'`).

## Comandos

```bash
npm install
npm run dev
npm run build
```

Listo para desplegar en **Vercel**, **Netlify** o **GitHub Pages** (`dist/`).
