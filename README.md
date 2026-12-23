# SEED LAB Open

**Languages:** English | [Русский](README.ru.md) | [Español](README.es.md) | [Deutsch](README.de.md)

Statistical diagnostics for categorical sequences, reproducible synthetic experiments, and finite-model observability.

**Research preview 0.1.0-preview.1.**

Not a cryptographic RNG, prediction engine, or consumer gambling tool.

## Interactive Explorer

Download [Explorer HTML](demo/index.html) and open it in a compatible browser.

The experimental interface supports English, Russian, Spanish and German.

The Explorer is a standalone research preview. Its browser acceptance and external scientific validation are not complete.

## Scientific documentation

[English](docs/science/SCIENCE.en.md) |
[Русский](docs/science/SCIENCE.ru.md) |
[Español](docs/science/SCIENCE.es.md) |
[Deutsch](docs/science/SCIENCE.de.md)

The documented experiments use synthetic controls. They do not establish predictive power or identify unknown generators.

## Run locally

Node.js 22 is the tested runtime. No external npm dependencies are required.

    npm test
    node research/order_calibration.js
    node research/spectrum_pilot.js
    node research/fusion_pilot.js

The three pilot commands emit synthetic JSON summaries. Their runtime depends on hardware. npm publication is intentionally disabled.

## Example

    const { stats } = require('./research/core');
    const result = stats([0, 1, 0, 2, 2, 3]);
    console.log(result);

The statistical core accepts 2–100000 integers from 0 to 36. Individual diagnostics impose additional bounds. Inspect each module's input contract and tests.

## Modules

| Module | Purpose |
| --- | --- |
| core, features, fingerprint, multiscale | Counts, descriptive statistics and dependence summaries |
| order_diagnostics, categorical_spectrum, recurrence_diagnostics | Conditional order, one-hot spectral and repeated-word diagnostics |
| bayesian_diagnostics | Comparison of specified IID categorical models |
| diagnostic_fusion, metrics, interpretation | Exploratory combination, multiplicity adjustment and uncertainty |
| controls | Reproducible synthetic controls, not security-grade randomness |
| observation_bounds, observation_partition | Counting bounds and explicitly supplied finite teaching models |

## Limitations

Non-rejection does not establish independence. Conditional permutation tests depend on their stated exchangeability null; Bayes factors compare specified models, not unknown generator identities. Short samples, model assumptions and limited diagnostic lengths constrain interpretation.

The fusion pilot is exploratory, with no established general advantage or sensitivity guarantee. Descriptive mutual information is not a calibrated dependence test by itself. Counting bounds are not evidence of state recovery. The legacy generator factories and callback-based Monte Carlo API are omitted.

The engineering test suites are not evidence of real-world RNG identification or predictive power. No external validation or profitability claim is made.

See CHANGELOG.md for the preview scope.

## License and contributions

See [LICENSE](LICENSE) and [NOTICE](NOTICE.md) for the proposed MIT release terms and provenance scope.

This repository remains in private pre-release review until its owner approves distribution.

See [CONTRIBUTING](CONTRIBUTING.md) and [SECURITY](SECURITY.md).
