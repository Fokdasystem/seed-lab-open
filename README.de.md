# SEED LAB Open

[English](README.md) · [Русский](README.ru.md) · [Español](README.es.md) · Deutsch

Statistische Diagnostik kategorialer Sequenzen, reproduzierbare synthetische Experimente und Beobachtbarkeit endlicher Modelle. **Forschungsvorschau 0.1.0-preview.1.** Kein kryptografischer RNG, kein Vorhersagesystem und kein Glücksspielwerkzeug.

## Lokale Ausführung

Die Referenzumgebung ist Node.js 22. Externe npm-Abhängigkeiten sind nicht erforderlich.

```sh
npm test
node research/order_calibration.js
node research/spectrum_pilot.js
node research/fusion_pilot.js
```

Die drei Pilotprogramme erzeugen synthetische JSON-Zusammenfassungen. Die Laufzeit hängt von der Hardware ab. Die npm-Veröffentlichung ist deaktiviert.

## Beispiel

```js
const { stats } = require('./research/core');
console.log(stats([0, 1, 0, 2, 2, 3]));
```

Der statistische Kern akzeptiert 2 bis 100000 ganze Zahlen von 0 bis 36. Einzelne Diagnoseverfahren haben zusätzliche Grenzen.

## Module

| Modul | Zweck |
| --- | --- |
| core, features, fingerprint, multiscale | Häufigkeiten, deskriptive Statistik und Abhängigkeit |
| order_diagnostics, categorical_spectrum, recurrence_diagnostics | Bedingte Reihenfolgediagnostik, One-Hot-Spektrum und wiederholte Wörter |
| bayesian_diagnostics | Vergleich spezifizierter IID-Modelle |
| diagnostic_fusion, metrics, interpretation | Explorative Kombination, Korrektur für multiples Testen und Unsicherheit |
| controls | Reproduzierbare synthetische Kontrollen, keine kryptografische Zufälligkeit |
| observation_bounds, observation_partition | Kombinatorische Schranken und vorgegebene endliche Lehrmodelle |

## Einschränkungen

Die Nichtverwerfung der Nullhypothese beweist keine Unabhängigkeit. Bedingte Permutationstests setzen die angegebene Austauschbarkeit voraus. Bayes-Faktoren vergleichen spezifizierte Modelle und identifizieren keine unbekannten Generatoren. Kleine Stichproben, Modellannahmen und Längengrenzen beeinflussen die Interpretation. Die Fusion ist explorativ; ein allgemeiner Vorteil oder garantierte Sensitivität ist nicht belegt. Deskriptive gegenseitige Information allein ist kein kalibrierter Abhängigkeitstest. Kombinatorische Schranken belegen keine Zustandsrekonstruktion. Frühere Generatorfabriken und die Callback-basierte Monte-Carlo-API sind ausgeschlossen.

Technische Tests belegen weder die Identifikation realer RNGs noch Vorhersagefähigkeit. Externe Validierung oder Rentabilität werden nicht behauptet. Siehe [CHANGELOG](CHANGELOG.md).

## Lizenz und Mitarbeit

Siehe [LICENSE](LICENSE), [NOTICE](NOTICE.md), [CONTRIBUTING](CONTRIBUTING.md) und [SECURITY](SECURITY.md). Die vorgeschlagene MIT-Lizenz bedarf der endgültigen Bestätigung durch den Eigentümer. Das Repository bleibt bis zur Freigabe privat.
