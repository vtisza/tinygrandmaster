# Experiment history

This ledger groups runs by their saved configuration timestamp in UTC. The [JSONL ledger](experiments.jsonl) retains the full per-epoch and per-rollout metrics, every within-epoch loss window, and evaluation summaries. The linked run files hold checkpoints and original reports.

Refresh both files after new experiments with `uv run python scripts/report-experiments.py`.

## Supervised training

| Run | UTC date | Epoch | Train loss | Validation loss | Validation top‑1 | Top‑3 | Top‑5 | Loss windows |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| [smoke-capl](../runs/smoke-capl/config.json) | 2026-12-17 | 1 | 3.274 | 3.395 | 13.4% | 25.4% | 29.9% | — |
| [verified-capl](../runs/verified-capl/config.json) | 2026-12-17 | 1 | 3.022 | 2.940 | 16.3% | 34.1% | 44.6% | — |
| [verified-shared](../runs/verified-shared/config.json) | 2026-12-17 | 1 | 3.048 | 2.979 | 15.7% | 33.6% | 45.3% | — |
| [verified-afterstate](../runs/verified-afterstate/config.json) | 2026-12-17 | 1 | 3.035 | 2.945 | 17.0% | 34.1% | 44.5% | — |
| [verified-direct](../runs/verified-direct/config.json) | 2026-12-17 | 1 | 3.188 | 3.035 | 14.5% | 32.2% | 43.6% | — |
| [verified-mps](../runs/verified-mps/config.json) | 2026-12-17 | 1 | 3.024 | 2.948 | 15.6% | 32.9% | 43.1% | — |
| [final-capl](../runs/final-capl/config.json) | 2026-12-17 | 1 | 3.022 | 2.945 | 15.9% | 33.0% | 44.6% | — |
| [final-direct](../runs/final-direct/config.json) | 2026-12-17 | 1 | 3.173 | 3.014 | 15.4% | 33.9% | 44.8% | — |
| [capl-100k-1epoch](../runs/capl-100k-1epoch/config.json) | 2026-12-17 | 1 | 2.320 | 2.217 | 34.8% | 59.8% | 71.0% | [2.888 → 2.210](../runs/capl-100k-1epoch/progress.jsonl) |
| [capl-100k-continuation](../runs/capl-100k-continuation/config.json) | 2026-12-17 | 1 | 2.147 | 2.152 | 36.2% | 61.5% | 72.7% | [2.195 → 2.119](../runs/capl-100k-continuation/progress.jsonl) |
| [capl-200k-mix](../runs/capl-200k-mix/config.json) | 2026-12-17 | 1 | 2.135 | 2.130 | 36.7% | 62.2% | 73.4% | [2.162 → 2.129](../runs/capl-200k-mix/progress.jsonl) |
| [direct-controlled-pass1](../runs/direct-controlled-pass1/config.json) | 2026-12-17 | 1 | 2.557 | 2.551 | 26.5% | 48.3% | 59.6% | [2.926 → 2.538](../runs/direct-controlled-pass1/progress.jsonl) |
| [capl-bilinear](../runs/capl-bilinear/config.json) | 2026-12-17 | 1 | 2.131 | 2.126 | 36.8% | 62.3% | 73.5% | [2.162 → 2.125](../runs/capl-bilinear/progress.jsonl) |
| [direct-controlled-pass2](../runs/direct-controlled-pass2/config.json) | 2026-12-17 | 1 | 2.457 | 2.461 | 28.7% | 51.0% | 62.3% | [2.506 → 2.450](../runs/direct-controlled-pass2/progress.jsonl) |
| [direct-controlled-pass3](../runs/direct-controlled-pass3/config.json) | 2026-12-17 | 1 | 2.448 | 2.449 | 28.9% | 51.4% | 62.6% | [2.465 → 2.443](../runs/direct-controlled-pass3/progress.jsonl) |
| [capl-cnn-pilot](../runs/capl-cnn-pilot/config.json) | 2026-12-17 | 1 | 2.794 | 2.635 | 25.9% | 47.6% | 58.4% | [2.874 → 2.652](../runs/capl-cnn-pilot/progress.jsonl) |
| [capl-cnn-pilot](../runs/capl-cnn-pilot/config.json) | 2026-12-17 | 2 | 2.551 | 2.564 | 27.6% | 49.6% | 60.8% | [2.574 → 2.511](../runs/capl-cnn-pilot/progress.jsonl) |
| [capl-cnn-pilot](../runs/capl-cnn-pilot/config.json) | 2026-12-17 | 3 | 2.464 | 2.515 | 28.0% | 51.7% | 62.7% | [2.479 → 2.439](../runs/capl-cnn-pilot/progress.jsonl) |
| [capl-mlp-pilot](../runs/capl-mlp-pilot/config.json) | 2026-12-17 | 1 | 2.842 | 2.758 | 23.1% | 43.2% | 54.1% | [2.889 → 2.758](../runs/capl-mlp-pilot/progress.jsonl) |
| [capl-mlp-pilot](../runs/capl-mlp-pilot/config.json) | 2026-12-17 | 2 | 2.628 | 2.710 | 24.6% | 45.3% | 55.9% | [2.657 → 2.576](../runs/capl-mlp-pilot/progress.jsonl) |
| [capl-mlp-pilot](../runs/capl-mlp-pilot/config.json) | 2026-12-17 | 3 | 2.459 | 2.731 | 24.9% | 46.0% | 57.0% | [2.482 → 2.419](../runs/capl-mlp-pilot/progress.jsonl) |
| [capl-bilinear-full-pass1](../runs/capl-bilinear-full-pass1/config.json) | 2026-12-17 | 1 | 2.346 | 2.242 | 34.4% | 59.0% | 70.3% | [2.883 → 2.232](../runs/capl-bilinear-full-pass1/progress.jsonl) |
| [capl-cnn-full-pass1](../runs/capl-cnn-full-pass1/config.json) | 2026-12-17 | 1 | 2.272 | 2.198 | 35.1% | 60.5% | 72.0% | [2.890 → 2.182](../runs/capl-cnn-full-pass1/progress.jsonl) |
| [capl-bilinear-full-pass2](../runs/capl-bilinear-full-pass2/config.json) | 2026-12-17 | 1 | 2.168 | 2.171 | 35.9% | 61.1% | 72.3% | [2.213 → 2.137](../runs/capl-bilinear-full-pass2/progress.jsonl) |
| [capl-cnn-full-pass2](../runs/capl-cnn-full-pass2/config.json) | 2026-12-17 | 1 | 2.116 | 2.116 | 36.8% | 62.8% | 74.1% | [2.158 → 2.090](../runs/capl-cnn-full-pass2/progress.jsonl) |
| [capl-bilinear-full-pass3](../runs/capl-bilinear-full-pass3/config.json) | 2026-12-17 | 1 | 2.151 | 2.146 | 36.4% | 61.8% | 73.0% | [2.174 → 2.145](../runs/capl-bilinear-full-pass3/progress.jsonl) |
| [capl-cnn-full-pass3](../runs/capl-cnn-full-pass3/config.json) | 2026-12-17 | 1 | 2.095 | 2.089 | 37.5% | 63.5% | 74.8% | [2.116 → 2.092](../runs/capl-cnn-full-pass3/progress.jsonl) |
| [capl-cosine-extra-epoch](../runs/capl-cosine-extra-epoch/config.json) | 2026-12-18 | 1 | 2.135 | 2.130 | 36.7% | 62.2% | 73.4% | [2.162 → 2.129](../runs/capl-cosine-extra-epoch/progress.jsonl) |
| [capl-cosine-extra-epoch](../runs/capl-cosine-extra-epoch/config.json) | 2026-12-18 | 2 | 2.113 | 2.121 | 36.9% | 62.4% | 73.6% | [2.135 → 2.111](../runs/capl-cosine-extra-epoch/progress.jsonl) |
| [capl-cnn-extra-epoch](../runs/capl-cnn-extra-epoch/config.json) | 2026-12-18 | 1 | 2.095 | 2.089 | 37.5% | 63.5% | 74.8% | [2.116 → 2.092](../runs/capl-cnn-extra-epoch/progress.jsonl) |
| [capl-cnn-extra-epoch](../runs/capl-cnn-extra-epoch/config.json) | 2026-12-18 | 2 | 2.076 | 2.078 | 37.7% | 63.8% | 75.1% | [2.091 → 2.079](../runs/capl-cnn-extra-epoch/progress.jsonl) |
| [capl-bilinear-extra-epoch](../runs/capl-bilinear-extra-epoch/config.json) | 2026-12-18 | 1 | 2.151 | 2.146 | 36.4% | 61.8% | 73.0% | [2.174 → 2.145](../runs/capl-bilinear-extra-epoch/progress.jsonl) |
| [capl-bilinear-extra-epoch](../runs/capl-bilinear-extra-epoch/config.json) | 2026-12-18 | 2 | 2.126 | 2.135 | 36.6% | 62.2% | 73.4% | [2.144 → 2.125](../runs/capl-bilinear-extra-epoch/progress.jsonl) |
| [capl-cosine-500k](../runs/capl-cosine-500k/config.json) | 2026-12-18 | 1 | 2.103 | 2.086 | 37.5% | 63.4% | 74.7% | [2.109 → 2.074](../runs/capl-cosine-500k/progress.jsonl) |
| [capl-cnn-500k](../runs/capl-cnn-500k/config.json) | 2026-12-18 | 1 | 2.055 | 2.038 | 38.5% | 65.1% | 76.4% | [2.080 → 2.019](../runs/capl-cnn-500k/progress.jsonl) |
| [capl-bilinear-500k](../runs/capl-bilinear-500k/config.json) | 2026-12-18 | 1 | 2.110 | 2.088 | 37.6% | 63.5% | 74.8% | [2.120 → 2.079](../runs/capl-bilinear-500k/progress.jsonl) |

## Validation by game phase

endgame: combined non-pawn material <= 24 (N/B=3, R=5, Q=9); otherwise opening: ply < 20; otherwise middlegame.

| Run | Phase | Positions | Loss | Top‑1 | Top‑3 | Top‑5 |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| [capl-100k-1epoch](../runs/capl-100k-1epoch/best.phases.json) | Opening | 220,880 | 1.672 | 47.2% | 76.2% | 86.5% |
| [capl-100k-1epoch](../runs/capl-100k-1epoch/best.phases.json) | Middlegame | 385,057 | 2.526 | 29.3% | 51.9% | 63.1% |
| [capl-100k-1epoch](../runs/capl-100k-1epoch/best.phases.json) | Endgame | 173,245 | 2.226 | 31.2% | 56.2% | 68.8% |
| [capl-100k-continuation](../runs/capl-100k-continuation/best.phases.json) | Opening | 220,880 | 1.599 | 48.9% | 77.9% | 87.9% |
| [capl-100k-continuation](../runs/capl-100k-continuation/best.phases.json) | Middlegame | 385,057 | 2.460 | 30.6% | 53.7% | 65.0% |
| [capl-100k-continuation](../runs/capl-100k-continuation/best.phases.json) | Endgame | 173,245 | 2.175 | 32.5% | 57.9% | 70.6% |
| [capl-200k-mix](../runs/capl-200k-mix/best.phases.json) | Opening | 220,880 | 1.580 | 49.6% | 78.3% | 88.2% |
| [capl-200k-mix](../runs/capl-200k-mix/best.phases.json) | Middlegame | 385,057 | 2.435 | 31.0% | 54.4% | 65.8% |
| [capl-200k-mix](../runs/capl-200k-mix/best.phases.json) | Endgame | 173,245 | 2.153 | 33.2% | 58.7% | 71.4% |
| [capl-bilinear](../runs/capl-bilinear/best.phases.json) | Opening | 220,880 | 1.580 | 49.5% | 78.3% | 88.3% |
| [capl-bilinear](../runs/capl-bilinear/best.phases.json) | Middlegame | 385,057 | 2.430 | 31.1% | 54.5% | 65.8% |
| [capl-bilinear](../runs/capl-bilinear/best.phases.json) | Endgame | 173,245 | 2.144 | 33.4% | 59.0% | 71.5% |
| [direct-controlled-pass3](../runs/direct-controlled-pass3/best.phases.json) | Opening | 220,880 | 1.733 | 46.4% | 74.5% | 84.8% |
| [direct-controlled-pass3](../runs/direct-controlled-pass3/best.phases.json) | Middlegame | 385,057 | 2.862 | 21.4% | 40.3% | 51.1% |
| [direct-controlled-pass3](../runs/direct-controlled-pass3/best.phases.json) | Endgame | 173,245 | 2.443 | 23.2% | 46.6% | 59.8% |
| [capl-cnn-pilot](../runs/capl-cnn-pilot/best.phases.json) | Opening | 8,620 | 2.211 | 36.0% | 62.7% | 73.9% |
| [capl-cnn-pilot](../runs/capl-cnn-pilot/best.phases.json) | Middlegame | 14,816 | 2.943 | 21.5% | 40.0% | 49.9% |
| [capl-cnn-pilot](../runs/capl-cnn-pilot/best.phases.json) | Endgame | 6,564 | 2.498 | 22.7% | 45.0% | 57.2% |
| [capl-cnn-pilot](../runs/capl-cnn-pilot/epoch-2.phases.json) | Opening | 8,620 | 2.135 | 38.3% | 64.7% | 76.3% |
| [capl-cnn-pilot](../runs/capl-cnn-pilot/epoch-2.phases.json) | Middlegame | 14,816 | 2.868 | 22.8% | 42.0% | 52.5% |
| [capl-cnn-pilot](../runs/capl-cnn-pilot/epoch-2.phases.json) | Endgame | 6,564 | 2.440 | 24.2% | 46.8% | 59.1% |
| [capl-cnn-pilot](../runs/capl-cnn-pilot/epoch-3.phases.json) | Opening | 8,620 | 2.080 | 37.2% | 67.5% | 78.8% |
| [capl-cnn-pilot](../runs/capl-cnn-pilot/epoch-3.phases.json) | Middlegame | 14,816 | 2.811 | 23.9% | 44.4% | 54.4% |
| [capl-cnn-pilot](../runs/capl-cnn-pilot/epoch-3.phases.json) | Endgame | 6,564 | 2.415 | 25.2% | 47.4% | 60.2% |
| [capl-mlp-pilot](../runs/capl-mlp-pilot/best.phases.json) | Opening | 8,620 | 2.319 | 34.0% | 58.4% | 71.4% |
| [capl-mlp-pilot](../runs/capl-mlp-pilot/best.phases.json) | Middlegame | 14,816 | 3.105 | 17.7% | 34.8% | 44.1% |
| [capl-mlp-pilot](../runs/capl-mlp-pilot/best.phases.json) | Endgame | 6,564 | 2.552 | 20.8% | 42.3% | 54.0% |
| [capl-mlp-pilot](../runs/capl-mlp-pilot/epoch-2.phases.json) | Opening | 8,620 | 2.228 | 35.7% | 61.8% | 73.5% |
| [capl-mlp-pilot](../runs/capl-mlp-pilot/epoch-2.phases.json) | Middlegame | 14,816 | 3.046 | 19.5% | 37.0% | 46.4% |
| [capl-mlp-pilot](../runs/capl-mlp-pilot/epoch-2.phases.json) | Endgame | 6,564 | 2.586 | 21.7% | 42.4% | 54.5% |
| [capl-mlp-pilot](../runs/capl-mlp-pilot/epoch-3.phases.json) | Opening | 8,620 | 2.185 | 35.8% | 63.0% | 74.8% |
| [capl-mlp-pilot](../runs/capl-mlp-pilot/epoch-3.phases.json) | Middlegame | 14,816 | 3.075 | 20.2% | 37.9% | 47.7% |
| [capl-mlp-pilot](../runs/capl-mlp-pilot/epoch-3.phases.json) | Endgame | 6,564 | 2.670 | 21.2% | 42.0% | 54.6% |
| [capl-bilinear-full-pass3](../runs/capl-bilinear-full-pass3/best.phases.json) | Opening | 220,880 | 1.596 | 49.3% | 78.2% | 88.1% |
| [capl-bilinear-full-pass3](../runs/capl-bilinear-full-pass3/best.phases.json) | Middlegame | 385,057 | 2.457 | 30.7% | 54.0% | 65.2% |
| [capl-bilinear-full-pass3](../runs/capl-bilinear-full-pass3/best.phases.json) | Endgame | 173,245 | 2.155 | 33.0% | 58.5% | 71.2% |
| [capl-cnn-full-pass3](../runs/capl-cnn-full-pass3/best.phases.json) | Opening | 220,880 | 1.582 | 49.6% | 78.4% | 88.3% |
| [capl-cnn-full-pass3](../runs/capl-cnn-full-pass3/best.phases.json) | Middlegame | 385,057 | 2.382 | 32.0% | 56.1% | 67.6% |
| [capl-cnn-full-pass3](../runs/capl-cnn-full-pass3/best.phases.json) | Endgame | 173,245 | 2.084 | 34.6% | 61.1% | 73.8% |

## Gameplay

Scores are wins/draws/losses. Stockfish-relative estimates outside the measured ladder are marked as extrapolated.

| Run | Evaluation | W/D/L | Truncated | Estimate |
| --- | --- | ---: | ---: | --- |
| smoke-capl | [random (random)](../runs/smoke-capl/random.json) | 0/0/0 | 2 | — |
| final-capl | [elo-smoke · final-capl (1320, 1500)](../runs/final-capl/elo-smoke.json) | 0/0/4 | 0 | all losses |
| final-capl | [paired-match-smoke (random)](../runs/final-capl/paired-match-smoke.json) | 0/0/0 | 2 | — |
| final-capl | [random (random)](../runs/final-capl/random.json) | 0/0/0 | 2 | — |
| capl-100k-continuation | [elo-baseline · capl-100k-1epoch (1320, 1500, 1700)](../runs/capl-100k-continuation/elo-baseline.json) | 0/2/28 | 0 | 863 (extrapolated) |
| capl-100k-continuation | [elo-continuation · capl-100k-continuation (1320, 1500, 1700)](../runs/capl-100k-continuation/elo-continuation.json) | 0/2/28 | 0 | 863 (extrapolated) |
| capl-100k-continuation | [mix-reference-random (random)](../runs/capl-100k-continuation/mix-reference-random.json) | 11/19/0 | 0 | — |
| capl-100k-continuation | [mix-reference-stockfish (stockfish-macos-universal)](../runs/capl-100k-continuation/mix-reference-stockfish.json) | 0/9/21 | 0 | — |
| capl-200k-mix | [elo · capl-200k-mix (1320, 1500, 1700)](../runs/capl-200k-mix/elo.json) | 0/2/28 | 0 | 863 (extrapolated) |
| capl-200k-mix | [mix-match-random (random)](../runs/capl-200k-mix/mix-match-random.json) | 11/19/0 | 0 | — |
| capl-200k-mix | [mix-match-stockfish (stockfish-macos-universal)](../runs/capl-200k-mix/mix-match-stockfish.json) | 0/10/20 | 0 | — |
| capl-bilinear | [bilinear-vs-cosine (best.pt)](../runs/capl-bilinear/bilinear-vs-cosine.json) | 11/40/9 | 0 | — |
| capl-bilinear | [bilinear-vs-direct (best.pt)](../runs/capl-bilinear/bilinear-vs-direct.json) | 28/32/0 | 0 | — |
| direct-controlled-pass3 | [direct-vs-cosine (best.pt)](../runs/direct-controlled-pass3/direct-vs-cosine.json) | 2/40/18 | 0 | — |
| capl-cnn-pilot | [cnn-vs-mlp-epoch-2 (epoch-2.pt)](../runs/capl-cnn-pilot/cnn-vs-mlp-epoch-2.json) | 1/58/1 | 0 | — |
| capl-cnn-pilot | [cnn-vs-mlp-epoch-3 (epoch-3.pt)](../runs/capl-cnn-pilot/cnn-vs-mlp-epoch-3.json) | 3/57/0 | 0 | — |
| capl-cnn-pilot | [cnn-vs-mlp (best.pt)](../runs/capl-cnn-pilot/cnn-vs-mlp.json) | 3/54/3 | 0 | — |
| capl-bilinear-full-pass3 | [full-bilinear-vs-cosine (best.pt)](../runs/capl-bilinear-full-pass3/full-bilinear-vs-cosine.json) | 10/45/5 | 0 | — |
| capl-cnn-full-pass3 | [full-cnn-vs-bilinear (best.pt)](../runs/capl-cnn-full-pass3/full-cnn-vs-bilinear.json) | 7/48/5 | 0 | — |
| capl-cnn-full-pass3 | [full-cnn-vs-cosine (best.pt)](../runs/capl-cnn-full-pass3/full-cnn-vs-cosine.json) | 6/49/5 | 0 | — |
| capl-cnn-extra-epoch | [extra-cnn-vs-bilinear (last.pt)](../runs/capl-cnn-extra-epoch/extra-cnn-vs-bilinear.json) | 6/48/6 | 0 | — |
| capl-cnn-extra-epoch | [extra-cnn-vs-cosine (last.pt)](../runs/capl-cnn-extra-epoch/extra-cnn-vs-cosine.json) | 15/41/4 | 0 | — |
| capl-bilinear-extra-epoch | [extra-bilinear-vs-cosine (last.pt)](../runs/capl-bilinear-extra-epoch/extra-bilinear-vs-cosine.json) | 7/41/12 | 0 | — |
| capl-cnn-500k | [500k-cnn-vs-bilinear (best.pt)](../runs/capl-cnn-500k/500k-cnn-vs-bilinear.json) | 12/42/6 | 0 | — |
| capl-cnn-500k | [500k-cnn-vs-cosine (best.pt)](../runs/capl-cnn-500k/500k-cnn-vs-cosine.json) | 11/40/9 | 0 | — |
| capl-cnn-500k | [500k-guard-cnn-vs-bilinear (best.pt)](../runs/capl-cnn-500k/500k-guard-cnn-vs-bilinear.json) | 17/32/11 | 0 | — |
| capl-cnn-500k | [500k-guard-cnn-vs-cosine (best.pt)](../runs/capl-cnn-500k/500k-guard-cnn-vs-cosine.json) | 23/26/11 | 0 | — |
| capl-cnn-500k | [elo-lowest · capl-cnn-500k (1320)](../runs/capl-cnn-500k/elo-lowest.json) | 1/3/6 | 0 | 1129 (extrapolated) |
| capl-bilinear-500k | [500k-bilinear-vs-cosine (best.pt)](../runs/capl-bilinear-500k/500k-bilinear-vs-cosine.json) | 7/47/6 | 0 | — |
| capl-bilinear-500k | [500k-guard-bilinear-vs-cosine (best.pt)](../runs/capl-bilinear-500k/500k-guard-bilinear-vs-cosine.json) | 19/27/14 | 0 | — |
