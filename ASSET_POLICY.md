# Política general de imágenes y documentos

Esta regla aplica a todas las páginas, documentos y entregables generados dentro de este proyecto.

## Regla principal

Toda imagen utilizada en un documento o página debe viajar dentro del mismo paquete de entrega. No se deben usar como dependencia final URLs temporales, placeholders de generación, enlaces firmados con expiración ni rutas externas cuando el documento deba descargarse o exportarse.

## Estructura obligatoria

- Imágenes públicas del sitio: `client/public/assets/`.
- Imágenes de documentos descargables: una carpeta `assets/` junto al documento o dentro de su carpeta de exportación.
- Las referencias deben ser relativas, por ejemplo `/assets/pizque-hero.webp` para el sitio o `assets/imagen.webp` dentro de un documento exportado.
- Los nombres deben ser estables, descriptivos y conservar la extensión real del archivo.

## Reglas de entrega

1. Descargar o copiar los bytes reales de cada imagen antes de crear el paquete final.
2. Verificar que el archivo exista, tenga un formato válido y no sea un placeholder.
3. Incluir las imágenes en el build, ZIP, PDF, DOCX, HTML o carpeta de entrega correspondiente.
4. Actualizar las referencias para que apunten al archivo local incluido.
5. Comprobar que el documento o sitio pueda abrirse sin conexión a la URL temporal original.
6. No eliminar los assets locales después de generar la vista previa.

## Excepción

Una URL externa solo puede conservarse cuando el usuario la solicita expresamente, cuando el contenido debe permanecer dinámico o cuando el documento no se está entregando como paquete autónomo. En esos casos debe indicarse que la imagen depende de internet.

## Estado actual

Las imágenes de Pizqué están almacenadas en `client/public/assets/` y el build las copia automáticamente a `dist/public/assets/`.
