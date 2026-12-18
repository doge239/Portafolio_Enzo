# Portafolio de Enzo Inostroza

Sitio estático en español con una selección de proyectos de [doge239](https://github.com/doge239). Incluye el retrato, el stack técnico, la formación en UCN Coquimbo, capturas ampliables de los proyectos y un selector de tema.

## Vista previa

Abre `index.html` en el navegador. También puedes abrir la carpeta en Visual Studio Code y usar el servidor local de tu preferencia. El sitio funciona sin instalar dependencias y las imágenes y fuentes se sirven desde `assets/`.

## Edición

- `index.html` contiene la presentación, las tecnologías y los enlaces a los repositorios. Para filtrar una tarjeta por varias categorías, sepáralas con espacios en su atributo `data-types`.
- `styles.css` define las dos paletas, la tipografía y el diseño adaptable.
- `script.js` activa los filtros y las animaciones de entrada al desplazarse. El contenido sigue visible sin JavaScript y las animaciones respetan la preferencia de movimiento reducido.
- `theme.js` inicia siempre en modo claro. El interruptor de sol y luna cambia el tema durante la visita. El cambio de tema revela la paleta en un círculo que se expande desde el selector. Los navegadores sin View Transitions aplican un fundido de color. Respeta la preferencia de movimiento reducido.
- Las fuentes Manrope y Bricolage Grotesque se distribuyen con sus licencias en `assets/fonts/`. Los iconos de tecnologías vienen de [Devicon](https://github.com/devicons/devicon) y su licencia está en `assets/icons/`. Los iconos de Neon y Power BI vienen de la colección [SVG Logos](https://iconify.design/icon-sets/logos/) de Iconify. Los iconos de Power Apps y Power Automate provienen de la [colección de Microsoft Power Platform](https://learn.microsoft.com/es-es/power-platform/guidance/icons).


## Capturas de proyectos

Las imágenes de `assets/previews/` son capturas de las interfaces de los repositorios enlazados en cada tarjeta. Banner-2 muestra la pantalla de acceso. Parquea y Gestor de Notas muestran sus paneles con datos de demostración locales. PC Factory muestra la portada con las imágenes de productos del repositorio. EventPass muestra su especificación OpenAPI renderizada en Swagger UI y Fonda Ucenín muestra una captura del [sitio publicado](https://doge239.github.io/Ucenin-Dieciochero/). Al pulsar una portada, la captura se abre en un cuadro que se puede cerrar con el botón, con Esc o pulsando fuera.

## Activar la descarga del CV

Guarda el PDF como `assets/cv-enzo-inostroza.pdf` y reemplaza el botón desactivado de la sección Contacto por este enlace. Quita también el mensaje con `id="cv-status"` cuando el PDF esté listo.

```html
<a class="button primary" href="./assets/cv-enzo-inostroza.pdf" download>
  <svg aria-hidden="true"><use href="#download-icon"></use></svg> Descargar CV
</a>
```

## GitHub Pages

Después de subir los archivos del sitio a la rama principal, configura **Settings → Pages → Deploy from a branch**. Selecciona `main` y `/(root)`. GitHub muestra la URL del sitio cuando termina el despliegue.
