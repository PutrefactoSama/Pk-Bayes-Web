# PK-Bayes Web

Sitio promocional estático para equipos de farmacia clínica y medicina. Abre la portada
en el navegador o ejecuta el servidor desde esta carpeta y visita
[la vista previa](http://127.0.0.1:8791/index.html).

```bash
python3 -m http.server 8791 --bind 127.0.0.1
```

## 1. Páginas

- `index.html` compara un caso antes y después de una muestra, permite explorar escenarios y explica cuánto pesan los datos del hospital.
- `farmacos.html` distingue los modelos de referencia de los institucionales. `ejemplos.html` reúne casos ficticios y fuentes clínicas.
- `funcionalidades.html` muestra el seguimiento y un ejemplo de exportación de vancomicina en CSV.
- `presentacion.html` incluye siete diapositivas y notas. La opción de impresión genera una página por diapositiva. La presentación antigua en formato PPTX quedó fuera de la navegación.
- `precios.html` explica la prueba, el piloto y el acceso. `acceso.html` enlaza al portal clínico. Las páginas `gracias.html` y `cancelado.html` orientan al visitante para consultar el estado del pago.

## 2. Solicitudes y acceso

En `assets/js/config.js`, `APP_URL` y `REGISTER_URL` apuntan al portal clínico.
`CONTACT_EMAIL` configura el destinatario del piloto. Si cambia, actualiza también el
enlace alternativo de `index.html` para navegadores sin JavaScript.

La solicitud abre un borrador por `mailto`. Solo se entrega si el visitante la envía
desde su cliente de correo. Las páginas públicas no procesan el pago ni activan
cuentas. El administrador revisa las solicitudes y asigna el hospital. Las condiciones
de prueba y renovación se comprueban en el portal antes de contratar.

## 3. Demostración reproducible

El navegador lee `assets/js/demostracion.js`. La demostración utiliza perfiles
ficticios, sin acceso a historias clínicas. Cada curva tiene 97 valores separados por
media hora. Hay 108 escenarios poblacionales para tres fármacos, tres perfiles,
cuatro dosis y tres intervalos. Las concentraciones a las 24 y 48 horas corresponden
al momento previo a la siguiente dosis.

El caso de vancomicina usa Thomson 2009, un hombre ficticio de 60 años y 75 kg con
creatinina de 1,0 mg/dL y 1.000 mg IV en una hora cada 12 h. El ajuste MAP utiliza tres
dosis y un nivel de 15 mg/L a las 35,5 h. La cuarta dosis es una proyección. El AUC₂₄
de 528 y 670 mg·h/L corresponde al estado estacionario estimado antes y después del
ajuste. La gráfica cubre las primeras 48 h.

Para repetir los cálculos, usa el entorno Python del motor y el repositorio clínico
local. La extracción temporal conserva intacta la rama de trabajo. La web se puede
abrir sin el repositorio clínico.

```bash
MOTOR="$(mktemp -d)"
git -C "../PK-Bayes Software/pk-bayes" archive 2f5166d939afed2edf9f4109d3ae647e2c196a89 \
  core bayes backend_api/model_registry.py priors | tar -xf - -C "$MOTOR"
PYTHONPATH="$MOTOR" python3 tools/generar-demostracion.py
node tools/verificar-demostracion.mjs
```

Si se cambia de versión del motor, revisa las cifras, las leyendas, los ejemplos
de exportación y las cuatro traducciones antes de publicar.

## 4. Publicación

Sirve los archivos HTML y sus recursos estáticos desde el mismo directorio base.
La web funciona sin compilación. Revisa los enlaces al portal y al correo, el plazo
de prueba, el video y los materiales descargables al preparar cada publicación.

## 5. Alcance clínico

Los ejemplos son educativos. Las curvas ilustran el comportamiento del motor en
casos ficticios. El desempeño predictivo requiere comparar estimaciones y mediciones
en la población de interés. La evaluación de desenlaces clínicos y económicos requiere
datos específicos del centro.

## 6. Idiomas y geolocalización

El sitio está completamente traducido a **Español, English, 中文 y 日本語** mediante
`assets/js/i18n.js`. Todo el texto visible (incluyendo `<title>`, meta descripción y
strings generados dinámicamente por `main.js`/`checkout.js`) usa claves de traducción
(`data-i18n`, `data-i18n-html`, `data-i18n-placeholder`, `data-i18n-title`, `data-i18n-desc`)
resueltas contra un diccionario único con paridad de claves garantizada en los 4 idiomas.

El idioma se detecta automáticamente con el mismo criterio que usa la app clínica
(`pk-bayes` frontend), en cascada y sin bloquear el primer render:

1. **Preferencia guardada** (`localStorage`, si el usuario ya eligió idioma manualmente).
2. **Zona horaria del dispositivo** (`Intl.DateTimeFormat`, instantáneo y sin permisos).
3. **Idioma del navegador** (`navigator.languages`).
4. **Geolocalización por IP** (`api.country.is`, en segundo plano, con timeout de 2s) —
   solo se consulta si ninguna señal anterior fue confiable, para evitar el "flash" de
   que la página cambie de idioma sola tras cargar.

Una vez que el usuario elige un idioma manualmente desde el selector del header, esa
elección se recuerda y ya no es sobrescrita por la detección automática. Para traducir
texto nuevo, agrega la clave a los 4 bloques (`es`/`en`/`zh`/`ja`) de `I18N` en `i18n.js`
y usa `data-i18n="clave"` en el HTML, o `window.PKBAYES_I18N.t("clave")` desde JS.

## 7. Auditorías antes de publicar

Ejecuta la verificación de escenarios y las auditorías de traducciones y contraste después de actualizar el sitio.

### Traducciones

```bash
python3 tools/auditar-i18n.py
```

Solo necesita Python 3, sin instalar nada. Revisa tres cosas:

- **Texto visible sin marcar.** Es el fallo que más se repite: cada vez que se
  rediseña una página, el contenido nuevo nace sin atributos `data-i18n` y esa
  sección queda solo en español sin que nada avise.
- **Claves rotas**, que dejan el texto en el idioma de reserva para siempre.
- **Diccionarios descuadrados**: una clave que está en español pero falta en otro
  idioma se queda sin traducir al cambiar.

No marca como problema los nombres de los idiomas en el selector (cada uno va
escrito en su propio idioma), la marca «PK-Bayes» ni las iniciales de los fármacos.

### Contraste

```bash
npm i -g playwright && npx playwright install chromium   # solo la primera vez
node tools/auditar-contraste.mjs
```

Abre cada página en Chromium y mide el contraste real de todo el texto visible
contra el mínimo WCAG AA (4,5:1 normal, 3:1 para texto grande). Agrupa los fallos
por par de colores, porque casi siempre son pocos tokens mal calibrados y no
muchos casos sueltos.

Se mide en el navegador y no leyendo el CSS porque el color que finalmente se ve
depende de las variables resueltas, de la cascada y de las capas de fondo
apiladas: el fallo que motivó esta herramienta era una banda que heredaba el color
de texto de su variante clara sobre un fondo azul noche —el titular quedaba en
1,00:1— y eso no se ve en ninguna regla aislada.
