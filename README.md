# TechMarket · Prototipo visual interactivo

Tienda virtual de productos y accesorios tecnológicos (audífonos, teclados, mouse, monitores y más).
Proyecto final del curso **Diseño Gráfico y de Interfaces — 2026-2**, Universidad Ricardo Palma.
Docente: Córdova Camones, Iván Hugo.

> Prototipo académico: el proceso de compra es **simulado**. No se solicitan ni procesan datos de pago.

## Equipo

| Integrante | Responsabilidad |
|---|---|
| Sarmiento Ramirez, Mauricio Alonso | Introducción y problema |
| Bambarén Pardo, Rodrigo Alonso | Segmentación y UX (perfiles, Customer Journey Map) |
| Valencia Bautista, Orlando Andrick | Arquitectura de información, wireframes y funcionalidades |
| Soria Otárola, Carlos Daniel | Diseño UI: identidad visual, colores, tipografías, componentes y patrones |
| Solano Puell, Josue Francisco | Prototipo visual interactivo, navegación y justificación de decisiones |

## Pantallas (flujo principal)

`Inicio → Catálogo → Detalle del producto → Carrito → Proceso de compra (Datos · Entrega · Revisión) → Confirmación`
con la ruta alternativa a **Comparación de productos** desde el catálogo o el detalle.

| Ruta | Pantalla |
|---|---|
| `/` | Inicio: banner, categorías, destacados y ofertas |
| `/catalogo` | Catálogo con buscador, filtros por categoría, marca y precio, orden y paginación |
| `/producto/:id` | Detalle: galería, precio, disponibilidad, cantidad, pestañas y garantía |
| `/comparar` | Tabla comparativa de hasta 3 productos |
| `/carrito` | Carrito: cantidades, eliminar con confirmación, subtotal y total |
| `/compra` | Proceso de compra en 3 pasos con validación en línea |
| `/confirmacion` | Pedido registrado con número y resumen |
| `/sistema-de-diseno` | Referencia viva de colores, tipografía, componentes y patrones |

## Sistema de diseño aplicado

- **Colores:** Azul confianza `#1D4ED8` (primario), Azul noche `#0B1B3B`, Cian tecnológico `#22D3EE` (acento, solo sobre fondo oscuro), neutros `#F1F5F9` `#CBD5E1` `#475569`, éxito `#15803D`, error `#B91C1C`, hover `#1E40AF`. Proporción 60-30-10.
- **Tipografía:** Space Grotesk (títulos y precios) e Inter (texto e interfaz), con la escala H1 44/52, H2 32/40, H3 22/30, cuerpo 16/24.
- **Accesibilidad:** contraste WCAG AA (4.5:1), controles de 44 px, foco visible, navegación por teclado, textos alternativos y mensajes que no dependen solo del color.

## 27 patrones de interfaz

- **Navegación (7):** menú principal fijo, breadcrumbs, mega menú de categorías, pestañas, stepper de compra, paginación, menú hamburguesa.
- **Entrada (6):** formulario por pasos, validación en línea, autocompletado de búsqueda, filtros por facetas, menú de ordenamiento, selector de cantidad.
- **Información (6):** cards de producto y categoría, tabla comparativa, acordeones, tooltips, insignias, galería con miniaturas.
- **Feedback (8):** toast de confirmación, contador del carrito, modal de confirmación, spinner de carga, errores en línea, aviso de compra simulada, estados vacíos, estados de interacción.

## Tecnología

React 19 + Vite · React Router · lucide-react (íconos de línea) · Fontsource (Inter y Space Grotesk) · CSS propio con variables de diseño.
El carrito y la comparación se guardan en `localStorage`. Las imágenes de producto son ilustraciones vectoriales propias.

## Ejecutar en local

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # genera dist/
```

## Despliegue

Desplegado en Vercel (framework Vite). `vercel.json` redirige todas las rutas a `index.html` para que funcionen los enlaces directos.
