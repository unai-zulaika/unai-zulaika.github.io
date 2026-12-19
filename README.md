# Unai Zulaika

Usa Node 24. En la raíz del proyecto ejecuta `npm ci` una sola vez y después `npm run dev`. Abre http://127.0.0.1:4173/ y edita en tu editor. Al guardar se recarga el navegador. Si cambias de tema o editas en Windows y se interrumpe la recarga, reinicia el comando. Para generar solo la web ejecuta `npm run build`.

## Escribir

Crea en articles un archivo como mi-articulo.md. Las tres primeras líneas deben contener el título con #, fecha ISO y subtítulo, sin líneas vacías entre ellas. Ejemplo completo:

```md
# My experiment
2026-12-18
How sensitive is the result to one observation?

## The question

The mean is $\mu$. Here is its definition.

$$
\mu = \frac{1}{n} \sum_{i=1}^{n} x_i
$$

![Description of my plot](images/my-plot.png)

## Discussion

<aside aria-label="Note"><b>Note</b>A short observation.</aside>

See the [paper](https://openreview.net/forum?id=flkIeLsw3N).
```

Pon my-plot.png en public/images. Usa nombres de archivo en minúsculas sin espacios, tildes ni caracteres especiales, separados por guiones. Los títulos ## crean el índice. KaTeX admite sintaxis matemática de LaTeX. Puedes usar HTML propio. Sube solo contenido de confianza. Todos los .md de articles se publican de inmediato al desplegar, incluso con fechas futuras. Guarda borradores fuera de articles.

El índice Writing y el RSS aparecen con el primer artículo. Los borradores deben quedarse fuera del repositorio público. La portada y las publicaciones se editan en templates/index.html.

## Diseño

Escribe un valor en theme.txt y guarda. editorial combina el color original con Lora y DM Sans y es la opción elegida. original mantiene la RC1. linen usa Lora y DM Sans, ink usa IBM Plex Serif y Sans, sage usa Source Serif 4 y Source Sans 3. Las fuentes y sus licencias están en public/fonts. Las fotografías originales conservan los créditos del pie de página.

## GitHub Pages

La carpeta docs contiene únicamente la web generada. No la edites a mano. Ejecuta npm run prepare-site antes de confirmar los cambios e incluye docs en el commit. El comando usa la URL de producción y no publica por sí solo.

Para la primera publicación selecciona Deploy from a branch en Settings → Pages y elige master, /docs tras integrar la rama. Para evitar un intervalo sin portada, puedes servir primero editorial-v1, /docs y luego pasar a master, /docs al integrar. Para volver a la versión inicial usa el commit e0ade55 en una rama y selecciona su raíz.

pages.yml.example queda inactivo como alternativa para migrar a GitHub Actions en el futuro.
