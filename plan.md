# Plan de implementación — Pizqué · Local Taste

## Dirección visual

### Estilos considerados

- **Editorial nocturno gastronómico** — 0.06
- **Minimalismo tropical luminoso** — 0.08
- **Boutique aeroportuario contemporáneo** — 0.07

**Estilo elegido: Editorial nocturno gastronómico.**

### Design Movement

Una mezcla de revista gastronómica contemporánea, hospitality premium y señalética aeroportuaria sobria: mucho espacio negativo, tipografía serif expresiva y fotografía con luz cálida.

### Core Principles

1. **Deseo antes que detalle:** platos y bebidas son el primer argumento visual.
2. **Local, no folclórico:** la identidad salvadoreña aparece en la calidez, los ingredientes y el lenguaje, sin clichés decorativos.
3. **Viaje sin fricción:** ubicación, puertas y CTA deben entenderse en segundos, especialmente en móvil.
4. **Lujo accesible:** una experiencia cuidada, pero cercana y fácil de visitar.

### Color Philosophy

Base carbón espresso (`#171817`) para crear profundidad y hacer que la fotografía respire. Marfil cremoso (`#F3EEE5`) para bloques editoriales y lectura. Verde oliva (`#A8B28A`) como firma natural y guiño a ingredientes locales. Ámbar tostado (`#D9A45B`) para acentos, estados activos y energía de viaje.

### Layout Paradigm

Composición editorial asimétrica: hero partido entre mensaje y fotografía, secciones con encabezados laterales, tarjetas que se superponen suavemente y un cierre a pantalla completa. Evitar una sucesión de bloques centrados iguales; usar ritmo de columnas, números de puerta y líneas de navegación como estructura.

### Signature Elements

- Micro-etiquetas en mayúsculas con tracking amplio y numeración editorial.
- Líneas finas y pequeños puntos de ruta inspirados en mapas de aeropuerto.
- Botones con flecha y subrayado animado, no pastillas genéricas.

### Interaction Philosophy

Las interacciones deben sentirse como avanzar por un itinerario: hover con desplazamiento corto, tabs de menú rápidos, anclas suaves y CTA persistente. Todo debe ser usable con teclado y tocarse cómodamente en móvil.

### Animation

Entrada de hero con fade + translate de 18px; tarjetas con stagger suave al aparecer; imagen con zoom mínimo en hover; el botón de reservar/visitar cambia solo el icono, no la posición del texto. Respetar `prefers-reduced-motion`.

### Typography System

- **Display:** `Cormorant Garamond`, serif de alto contraste, para titulares y cifras.
- **UI/body:** `Manrope`, sans geométrica para navegación, párrafos y CTA.
- Escala: eyebrow 11px/0.2em, body 16–18px, display 56–92px desktop y 46px mobile.

### Brand Essence

**Pizqué convierte una pausa entre vuelos en un recuerdo de El Salvador: cocina local, atmósfera contemporánea y dos puertas para encontrarnos.**

Adjetivos: cálida, curiosa, refinada.

### Brand Voice

Frases cortas, sensoriales y confiadas. Habla de “tu viaje”, “sabores locales” y “una pausa que sí vale la pena”.

Ejemplos:

- “Sabores que hacen especial tu viaje.”
- “Antes de despegar, descubre algo muy nuestro.”

### Wordmark & Logo

Mientras llega el logotipo oficial, usar un wordmark tipográfico provisional: “PIZQUÉ” en serif display, con un punto ámbar sobre la É y la firma “LOCAL TASTE” en sans condensada. No se presenta como logotipo final; está preparado para sustituirse por el arte oficial.

### Signature Brand Color

Verde oliva salvia `#A8B28A`, aplicado como acento reconocible en botones secundarios, indicadores de puerta y detalles de fotografía.

## Implementación

- React + Tailwind/Vite sobre el starter `web-db-user`.
- Página única responsive en `/` con navegación por anclas.
- Imágenes editoriales servidas desde `client/public/assets/`.
- Estado de menú interactivo con categorías: favoritos, desayunos, bebidas.
- CTA de menú abre un panel ligero con mensaje de “menú completo próximamente” y datos de contacto/ubicación.
- `public/manus-routes.json` declara la ruta `/`.
- Accesibilidad: alt text, focus visible, contraste, navegación semántica y respeto a reduced motion.
