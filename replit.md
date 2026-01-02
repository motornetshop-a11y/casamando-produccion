# Casa Mando Importaciones - Website

## Descripción del Proyecto

Sitio web corporativo moderno e innovador para Casa Mando Importaciones, empresa especializada en la venta de aceites de motor, amortiguadores y piezas de suspensión, además de distribuidor oficial de MOBIS.

## Concepto de Diseño

El diseño rompe con los esquemas tradicionales del sector automotriz, ofreciendo una experiencia visual tecnológica, empresarial y atractiva con énfasis en el color azul en distintas intensidades (azul oscuro, azul eléctrico, azul metálico).

### Características Principales

- **Navegación Innovadora**: Menú flotante expandible sin barra tradicional superior
- **Hero Section Dinámico**: Con efectos parallax y animaciones fluidas
- **Sección de Marcas Interactiva**: Glassmorphism effects con información al hover
- **Catálogo de Productos**: Tarjetas animadas con hover effects
- **Diseño Responsive**: Optimizado para móvil, tablet y escritorio
- **Animaciones Suaves**: Motion UI, blur effects, y transiciones elegantes
- **SEO Optimizado**: Estructura HTML5 semántica con meta tags completos

## Marcas Representadas

- **Hyundai XTeer**: Lubricantes premium
- **Durae**: Calidad 100% garantizada
- **MOBIS**: Distribuidor oficial de partes originales Hyundai
- **Seco**: Sistemas de suspensión

## Tecnologías Utilizadas

### Frontend
- React 18
- TypeScript
- Tailwind CSS
- Wouter (routing)
- TanStack Query
- Shadcn/ui components
- Lucide React (icons)

### Backend
- Express.js
- Nodemailer (formulario de contacto)

## Estructura del Proyecto

```
client/
├── src/
│   ├── components/
│   │   ├── ui/              # Shadcn UI components
│   │   ├── floating-nav.tsx # Navegación flotante
│   │   ├── hero-section.tsx # Sección hero con parallax
│   │   ├── brands-section.tsx # Marcas con glassmorphism
│   │   ├── products-section.tsx # Catálogo de productos
│   │   ├── why-choose-us.tsx # Por qué elegirnos
│   │   ├── contact-section.tsx # Formulario de contacto
│   │   └── footer.tsx       # Footer completo
│   ├── pages/
│   │   ├── home.tsx         # Página principal
│   │   └── not-found.tsx    # 404
│   ├── App.tsx
│   └── index.css            # Estilos globales y variables CSS
├── index.html               # SEO meta tags
server/
├── routes.ts                # API endpoints
└── storage.ts               # Data storage interface
attached_assets/             # Logos de marcas
```

## Paleta de Colores

### Modo Claro
- **Primary**: Electric Blue (210, 100%, 50%)
- **Secondary**: Metallic Blue (215, 40%, 45%)
- **Accent**: Soft Blue (200, 60%, 70%)
- **Foreground**: Near Black Blue (220, 50%, 10%)

### Modo Oscuro
- **Background**: Deep Blue (220, 50%, 8%)
- **Card**: Dark Blue (220, 45%, 12%)
- Mismos colores primary, secondary y accent adaptados

## Características de Diseño

### Animaciones Implementadas
- `fade-in`: Aparición suave
- `slide-up`: Deslizamiento desde abajo
- `slide-in-right`: Deslizamiento desde la derecha
- `float`: Efecto flotante continuo
- `glow`: Efecto de brillo pulsante

### Efectos Visuales
- **Glassmorphism**: Efecto de vidrio esmerilado en cards
- **Parallax**: Múltiples capas de profundidad
- **Blur Effects**: Fondos difuminados para profundidad
- **Hover Elevate**: Sistema de elevación en hover/active
- **Gradientes**: Gradientes azules en elementos clave

## Secciones del Sitio

1. **Hero**: Presentación impactante con slogan y estadísticas
2. **Marcas**: Grid interactivo de marcas con información expandible
3. **Productos**: Catálogo de aceites, amortiguadores, suspensión y MOBIS
4. **Por Qué Elegirnos**: 6 razones con iconos animados
5. **Contacto**: Formulario, información de contacto y mapa
6. **Footer**: Links, información corporativa y redes sociales

## Estado Actual del Desarrollo

### Completado ✅
- [x] Configuración de diseño (Tailwind, colores, tipografía)
- [x] SEO meta tags optimizados
- [x] Navegación flotante responsive con animaciones
- [x] Hero section con parallax y efectos dinámicos
- [x] Sección de marcas con glassmorphism interactivo
- [x] Catálogo de productos con animaciones hover
- [x] Sección "Por qué elegirnos" con iconos animados
- [x] Formulario de contacto con validación
- [x] Footer completo con enlaces y redes sociales
- [x] Diseño responsive completo (móvil, tablet, escritorio)
- [x] Animaciones y transiciones suaves en toda la app
- [x] Backend: Endpoint /api/contact con Nodemailer
- [x] Integración: Formulario conectado con backend usando TanStack Query
- [x] Sistema de notificaciones con toast
- [x] Estados de carga y éxito en formulario

### En Desarrollo 🔄
- [ ] Testing: Pruebas end-to-end con Playwright

## Información de Contacto (Placeholder)

- **Teléfono**: +57 (1) 234 5678 / +57 (1) 234 5679
- **Email**: ventas@casamando.com
- **Ubicación**: Calle 123 #45-67, Bogotá, Colombia

## Notas de Desarrollo

- Los logos de marcas se encuentran en `attached_assets/`
- El sistema de colores está configurado en `index.css` usando el formato HSL
- Todas las animaciones usan easing suave (cubic-bezier)
- El sitio es completamente responsive con breakpoints estándar de Tailwind
- Se utilizan componentes Shadcn para consistencia visual
