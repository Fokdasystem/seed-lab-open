# SEED LAB Open

[English](README.md) · [Русский](README.ru.md) · Español · [Deutsch](README.de.md)

Diagnóstico estadístico de secuencias categóricas, experimentos sintéticos reproducibles y observabilidad de modelos finitos. **Versión preliminar de investigación 0.1.0-preview.1.** No es un RNG criptográfico, un motor de predicción ni una herramienta de apuestas.

## Ejecución local

El entorno de referencia es Node.js 22. No requiere dependencias externas de npm.

```sh
npm test
node research/order_calibration.js
node research/spectrum_pilot.js
node research/fusion_pilot.js
```

Los tres programas piloto generan resúmenes sintéticos en JSON. El tiempo de ejecución depende del equipo. La publicación en npm está deshabilitada.

## Ejemplo

```js
const { stats } = require('./research/core');
console.log(stats([0, 1, 0, 2, 2, 3]));
```

El núcleo acepta entre 2 y 100000 enteros de 0 a 36. Algunos diagnósticos tienen restricciones adicionales.

## Módulos

| Módulo | Finalidad |
| --- | --- |
| core, features, fingerprint, multiscale | Frecuencias, estadística descriptiva y dependencia |
| order_diagnostics, categorical_spectrum, recurrence_diagnostics | Orden condicional, espectro one-hot y palabras repetidas |
| bayesian_diagnostics | Comparación de modelos IID especificados |
| diagnostic_fusion, metrics, interpretation | Combinación exploratoria, ajuste por multiplicidad e incertidumbre |
| controls | Controles sintéticos reproducibles, no aleatoriedad criptográfica |
| observation_bounds, observation_partition | Cotas combinatorias y modelos didácticos finitos especificados |

## Limitaciones

No rechazar la hipótesis nula no demuestra independencia. Las pruebas condicionales de permutación dependen de la intercambiabilidad. Los factores de Bayes comparan modelos especificados, no identifican generadores desconocidos. Las muestras pequeñas, los supuestos y los límites de longitud condicionan la interpretación. La fusión es exploratoria, sin ventaja general ni sensibilidad garantizada. La información mutua descriptiva no constituye por sí sola una prueba calibrada de dependencia. Las cotas combinatorias no demuestran recuperación del estado. Se excluyen las antiguas fábricas de generadores y la API Monte Carlo basada en callbacks.

Las pruebas de ingeniería no demuestran identificación de RNG reales ni capacidad predictiva. No se afirma validación externa ni rentabilidad. Véase [CHANGELOG](CHANGELOG.md).

## Licencia y contribuciones

Véanse [LICENSE](LICENSE), [NOTICE](NOTICE.md), [CONTRIBUTING](CONTRIBUTING.md) y [SECURITY](SECURITY.md). La licencia MIT propuesta está sujeta a confirmación final del propietario. El repositorio permanece privado hasta que se autorice su publicación.
