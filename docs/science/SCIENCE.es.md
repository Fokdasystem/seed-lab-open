# Validación científica — Explorer 1.0 RC2

## Métodos y limitaciones

El modelo nulo supone extracciones independientes y uniformes de 0 a 36. Las pruebas utilizan la discrepancia de Pearson, el exceso de repeticiones adyacentes y el máximo recuento estandarizado de coincidencias en retardos 1–64, limitado por la longitud. De 499 referencias simuladas, las primeras 199 también se usan para la estructura. Los valores p de cola superior son (hits+1)/(B+1). Holm ajusta tres pruebas con alfa 0,05.

El sesgo sustituye una extracción por cero con probabilidad e; la copia sustituye por la observación anterior con probabilidad e, salvo la primera posición. Son alternativas específicas. Los scripts usan xorshift32 determinista y el navegador Web Crypto. Los resultados proceden de archivos existentes, sin repetición independiente.

Los intervalos de Wilson son aproximados, puntuales y no simultáneos. No rechazar no demuestra aleatoriedad; rechazar no demuestra predictibilidad ni identifica el generador. Sin validación externa. Pendientes las pruebas de navegador y Android físico.


| Tamaño | Escenario | Efecto | Rechazos / ensayos | Wilson 95% |
|---:|---|---:|---:|---:|
| 120 | Uniforme | 0% | 6/150 | 1.8%–8.5% |
| 120 | Sesgo | 1% | 8/150 | 2.7%–10.2% |
| 120 | Sesgo | 2% | 8/150 | 2.7%–10.2% |
| 120 | Sesgo | 5% | 28/150 | 13.2%–25.7% |
| 120 | Copia | 1% | 8/150 | 2.7%–10.2% |
| 120 | Copia | 2% | 35/150 | 17.3%–30.7% |
| 120 | Copia | 5% | 88/150 | 50.7%–66.2% |
| 500 | Uniforme | 0% | 3/150 | 0.7%–5.7% |
| 500 | Sesgo | 1% | 9/150 | 3.2%–11.0% |
| 500 | Sesgo | 2% | 19/150 | 8.3%–18.9% |
| 500 | Sesgo | 5% | 131/150 | 81.1%–91.7% |
| 500 | Copia | 1% | 38/150 | 19.0%–32.8% |
| 500 | Copia | 2% | 76/150 | 42.7%–58.6% |
| 500 | Copia | 5% | 150/150 | 97.5%–100.0% |
| 1000 | Uniforme | 0% | 3/40 | 2.6%–19.9% |
| 1000 | Sesgo | 1% | 4/40 | 4.0%–23.1% |
| 1000 | Sesgo | 2% | 17/40 | 28.5%–57.8% |
| 1000 | Sesgo | 5% | 39/40 | 87.1%–99.6% |
| 1000 | Copia | 1% | 11/40 | 16.1%–42.8% |
| 1000 | Copia | 2% | 37/40 | 80.1%–97.4% |
| 1000 | Copia | 5% | 40/40 | 91.2%–100.0% |
| 2000 | Uniforme | 0% | 2/40 | 1.4%–16.5% |
| 2000 | Sesgo | 1% | 5/40 | 5.5%–26.1% |
| 2000 | Sesgo | 2% | 20/40 | 35.2%–64.8% |
| 2000 | Sesgo | 5% | 40/40 | 91.2%–100.0% |
| 2000 | Copia | 1% | 28/40 | 54.6%–81.9% |
| 2000 | Copia | 2% | 39/40 | 87.1%–99.6% |
| 2000 | Copia | 5% | 40/40 | 91.2%–100.0% |
