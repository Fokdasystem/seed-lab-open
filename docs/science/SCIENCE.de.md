# Wissenschaftliche Validierung — Explorer 1.0 RC2

## Methoden und Grenzen

Das Nullmodell besteht aus unabhängigen gleichverteilten Ziehungen von 0 bis 36. Die Tests verwenden die Pearson-Häufigkeitsstatistik, überzählige benachbarte Wiederholungen und die maximale standardisierte Trefferzahl bei Abständen 1–64, begrenzt durch die Stichprobenlänge. Von 499 Referenzen dienen die ersten 199 auch dem Strukturtest. Oberseitige Monte-Carlo-p-Werte: (hits+1)/(B+1). Holm korrigiert drei Tests bei Alpha 0,05.

Die Verzerrung ersetzt eine Ziehung mit Wahrscheinlichkeit e durch Null; Kopieren ersetzt sie mit Wahrscheinlichkeit e durch die vorherige Beobachtung, außer an erster Stelle. Dies sind spezifische Alternativen. Skripte nutzen deterministisches xorshift32, der Browser Web Crypto. Ergebnisse stammen aus vorhandenen Dateien, ohne unabhängige Wiederholung.

Wilson-Intervalle sind approximativ, punktweise und nicht simultan. Nichtverwerfen beweist keine Zufälligkeit; Verwerfen beweist keine Vorhersagbarkeit und identifiziert keinen Generator. Keine externe Validierung. Browser- und physische Android-Tests stehen aus.


| Umfang | Szenario | Effekt | Verwerfungen / Versuche | Wilson 95% |
|---:|---|---:|---:|---:|
| 120 | Gleichverteilt | 0% | 6/150 | 1.8%–8.5% |
| 120 | Verzerrung | 1% | 8/150 | 2.7%–10.2% |
| 120 | Verzerrung | 2% | 8/150 | 2.7%–10.2% |
| 120 | Verzerrung | 5% | 28/150 | 13.2%–25.7% |
| 120 | Kopie | 1% | 8/150 | 2.7%–10.2% |
| 120 | Kopie | 2% | 35/150 | 17.3%–30.7% |
| 120 | Kopie | 5% | 88/150 | 50.7%–66.2% |
| 500 | Gleichverteilt | 0% | 3/150 | 0.7%–5.7% |
| 500 | Verzerrung | 1% | 9/150 | 3.2%–11.0% |
| 500 | Verzerrung | 2% | 19/150 | 8.3%–18.9% |
| 500 | Verzerrung | 5% | 131/150 | 81.1%–91.7% |
| 500 | Kopie | 1% | 38/150 | 19.0%–32.8% |
| 500 | Kopie | 2% | 76/150 | 42.7%–58.6% |
| 500 | Kopie | 5% | 150/150 | 97.5%–100.0% |
| 1000 | Gleichverteilt | 0% | 3/40 | 2.6%–19.9% |
| 1000 | Verzerrung | 1% | 4/40 | 4.0%–23.1% |
| 1000 | Verzerrung | 2% | 17/40 | 28.5%–57.8% |
| 1000 | Verzerrung | 5% | 39/40 | 87.1%–99.6% |
| 1000 | Kopie | 1% | 11/40 | 16.1%–42.8% |
| 1000 | Kopie | 2% | 37/40 | 80.1%–97.4% |
| 1000 | Kopie | 5% | 40/40 | 91.2%–100.0% |
| 2000 | Gleichverteilt | 0% | 2/40 | 1.4%–16.5% |
| 2000 | Verzerrung | 1% | 5/40 | 5.5%–26.1% |
| 2000 | Verzerrung | 2% | 20/40 | 35.2%–64.8% |
| 2000 | Verzerrung | 5% | 40/40 | 91.2%–100.0% |
| 2000 | Kopie | 1% | 28/40 | 54.6%–81.9% |
| 2000 | Kopie | 2% | 39/40 | 87.1%–99.6% |
| 2000 | Kopie | 5% | 40/40 | 91.2%–100.0% |
