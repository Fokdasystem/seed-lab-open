# Scientific validation — Explorer 1.0 RC2

## Methods and limitations

The null model is independent uniform draws from 0–36. The tests use Pearson frequency discrepancy, excess adjacent repeats and the maximum standardized equality count across lags 1–64 (bounded by sample length). Of 499 simulated reference sequences, the first 199 also supply the lag statistic. Upper-tail Monte Carlo p-values use (hits+1)/(B+1). Holm adjusts the three p-values at alpha 0.05.

Synthetic bias replaces a draw with zero with probability e; copy replaces a draw with the previous observation with probability e, except at the first position. These are specific alternatives, not universal measures of bias. The pilot scripts use deterministic xorshift32; the browser uses Web Crypto. The reported counts are read from existing experiment files, not independently rerun.

Pointwise Wilson intervals are approximate and not simultaneous. Non-rejection does not establish randomness; rejection does not establish predictability or identify a generator. No external validation. Browser and physical Android acceptance remain pending.


| Sample size | Scenario | Effect | Rejections / trials | Wilson 95% |
|---:|---|---:|---:|---:|
| 120 | Uniform | 0% | 6/150 | 1.8%–8.5% |
| 120 | Bias | 1% | 8/150 | 2.7%–10.2% |
| 120 | Bias | 2% | 8/150 | 2.7%–10.2% |
| 120 | Bias | 5% | 28/150 | 13.2%–25.7% |
| 120 | Copy | 1% | 8/150 | 2.7%–10.2% |
| 120 | Copy | 2% | 35/150 | 17.3%–30.7% |
| 120 | Copy | 5% | 88/150 | 50.7%–66.2% |
| 500 | Uniform | 0% | 3/150 | 0.7%–5.7% |
| 500 | Bias | 1% | 9/150 | 3.2%–11.0% |
| 500 | Bias | 2% | 19/150 | 8.3%–18.9% |
| 500 | Bias | 5% | 131/150 | 81.1%–91.7% |
| 500 | Copy | 1% | 38/150 | 19.0%–32.8% |
| 500 | Copy | 2% | 76/150 | 42.7%–58.6% |
| 500 | Copy | 5% | 150/150 | 97.5%–100.0% |
| 1000 | Uniform | 0% | 3/40 | 2.6%–19.9% |
| 1000 | Bias | 1% | 4/40 | 4.0%–23.1% |
| 1000 | Bias | 2% | 17/40 | 28.5%–57.8% |
| 1000 | Bias | 5% | 39/40 | 87.1%–99.6% |
| 1000 | Copy | 1% | 11/40 | 16.1%–42.8% |
| 1000 | Copy | 2% | 37/40 | 80.1%–97.4% |
| 1000 | Copy | 5% | 40/40 | 91.2%–100.0% |
| 2000 | Uniform | 0% | 2/40 | 1.4%–16.5% |
| 2000 | Bias | 1% | 5/40 | 5.5%–26.1% |
| 2000 | Bias | 2% | 20/40 | 35.2%–64.8% |
| 2000 | Bias | 5% | 40/40 | 91.2%–100.0% |
| 2000 | Copy | 1% | 28/40 | 54.6%–81.9% |
| 2000 | Copy | 2% | 39/40 | 87.1%–99.6% |
| 2000 | Copy | 5% | 40/40 | 91.2%–100.0% |
