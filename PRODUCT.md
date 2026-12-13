# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

La web se dirige a los equipos de farmacia clínica, medicina interna, cuidados intensivos, infectología y nefrología. También permite presentar una propuesta de piloto ante el comité de farmacia, la dirección médica y los responsables de informática del hospital.

## Product Purpose

PK-Bayes ayuda a interpretar niveles plasmáticos y a comparar pautas de vancomicina, fenitoína y ácido valproico mediante modelos farmacocinéticos poblacionales y estimación individual bayesiana MAP. El equipo clínico revisa los datos, interpreta las estimaciones y decide el tratamiento.

## Positioning

**¿Qué cambia con un nivel plasmático?** El visitante puede incorporar una muestra simulada y ver cómo cambia la exposición estimada, manteniendo las mismas dosis. El caso de vancomicina se puede seguir desde la curva y el historial hasta el ejemplo de exportación.

El objetivo de la web es que un equipo interesado solicite un piloto. En la demostración se puede acordar qué predicciones comparar con niveles medidos, en qué pacientes y durante qué periodo. El enlace de acceso lleva al portal para solicitar una cuenta. El formulario de piloto prepara un correo que el visitante debe enviar.

## Operating Context

Seguimiento de tratamientos en hospitalización, revisión farmacocinética en sala, discusión de casos entre profesionales y evaluación institucional de las predicciones. Los casos públicos son sintéticos. El sitio comercial no solicita datos de pacientes.

## Capabilities and Constraints

- Diez variantes de modelo. Vancomicina cuenta con cinco, fenitoína con tres y ácido valproico con dos. Cada fármaco dispone de una variante institucional.
- El ajuste individual usa las dosis y las muestras del caso. La referencia institucional incorpora datos al reunir diez pacientes elegibles en el mismo hospital, fármaco y grupo. El peso de los datos locales es n / (n + 10) a partir de ese umbral.
- El simulador público permite explorar 108 escenarios calculados previamente. La versión del motor, los supuestos y las comprobaciones se documentan en README.md.
- El sesgo y el error de predicción se evalúan con mediciones comparables. Las pruebas de software verifican el funcionamiento del código. Las afirmaciones de beneficio clínico, ahorro, velocidad, resultados de validación o certificación requieren evidencia específica para la versión y el uso anunciados.
- Las páginas se mantienen en español, inglés, chino y japonés. La auditoría de claves se ejecuta con tools/auditar-i18n.py.
- En la interfaz se evitan los guiones largos y medios.

## Brand Commitments

- Nombre de marca: **PK-Bayes**.
- Estética solicitada: Fusión de **Apple Design** (calma clínica, materiales físicos, translucidez calibrada, concentric squircles, legibilidad de datos estilo Apple Health Pro) con **Framer Design** (interactividad audaz, micro-canvases dinámicos en vivo, físicas táctiles, telemetría visual de alta precisión).

## Guion propuesto para el video de 90 segundos

Versión de trabajo para sustituir la locución y los rótulos en la próxima edición. Los tiempos corresponden a los seis capítulos del montaje actual. La locución requiere sincronización al grabar.

| Inicio | Rótulo en pantalla | Locución |
| --- | --- | --- |
| 0:00 | ¿Qué cambia con un nivel plasmático? | Llega un resultado del laboratorio. ¿Cómo cambia lo que esperabas de la pauta actual? Con PK-Bayes, tu equipo puede revisar las dosis administradas, incorporar la muestra y comparar las curvas. |
| 0:16 | Vancomicina y función renal | En vancomicina, elige entre cinco modelos de dos compartimentos. Sitúa cada muestra en el tiempo y revisa cómo cambia la exposición estimada con la función renal y las sesiones de diálisis. |
| 0:30,5 | Fenitoína y albúmina | Con fenitoína, la relación entre la dosis y la concentración es no lineal. Revisa el nivel total, la albúmina y la función renal. La corrección de Winter-Tozer estima el total corregido. Para conocer la concentración libre se requiere una medición específica. |
| 0:49,5 | Ácido valproico e interacciones | Para el ácido valproico puedes explorar pautas orales e intravenosas. Si hay un carbapenémico, la plataforma destaca la interacción y excluye el caso del aprendizaje institucional. |
| 1:03,5 | ¿Cuándo influyen los datos de tu hospital? | El ajuste individual utiliza las muestras del caso. El modelo institucional empieza a incorporar datos locales cuando el grupo reúne diez pacientes elegibles. Puedes revisar los errores y exportar los datos por fármaco. |
| 1:16,5 | Solicita un piloto para tu servicio | Explora un caso sintético en PK-Bayes punto com. Compara las estimaciones con y sin muestra, y solicita una demostración para definir qué evaluar con tu equipo. |
