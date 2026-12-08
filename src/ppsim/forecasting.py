"""Statistical demand forecast: additive Holt-Winters exponential smoothing, and a rolling
backtest that records what the forecast said 1, 2 and 3 months ahead (forecast by lag).

The model is the textbook additive seasonal method with a damped trend:

    level_t    = a (y_t - s_{t-m}) + (1 - a)(level_{t-1} + phi * trend_{t-1})
    trend_t    = b (level_t - level_{t-1}) + (1 - b) phi * trend_{t-1}
    season_t   = g (y_t - level_t) + (1 - g) s_{t-m}
    forecast_{t+h} = level_t + (phi + ... + phi^h) trend_t + s_{t+h-m(k+1)}

Smoothing weights are chosen by grid search on in-sample one-step squared error, refit at
every backtest origin using only the data known at that origin.
"""
from __future__ import annotations

from itertools import product
from typing import Optional, Sequence, Tuple

import numpy as np
import pandas as pd

GRID_ALPHA = (0.1, 0.2, 0.3, 0.5)
GRID_BETA = (0.0, 0.05, 0.1)
GRID_GAMMA = (0.1, 0.2, 0.3)
GRID_PHI = (0.9, 1.0)


def _init(y: np.ndarray, m: int) -> Tuple[float, float, np.ndarray]:
    """Classical start, as of the last point of the first season: trend = mean change between
    the first two seasons per period; level = first season's mean moved to its last point;
    seasonal index = first season minus its trend line."""
    s1, s2 = y[:m], y[m:2 * m]
    trend = float((s2.mean() - s1.mean()) / m)
    centre = (m - 1) / 2
    line = s1.mean() + trend * (np.arange(m) - centre)
    level = float(s1.mean() + trend * centre)
    return level, trend, (s1 - line).astype(float)


def holt_winters(y: Sequence[float], m: int, alpha: float, beta: float, gamma: float, phi: float,
                 horizon: int) -> Tuple[np.ndarray, float]:
    """Fit on ``y`` with fixed weights. Returns (forecasts for 1..horizon, one-step SSE)."""
    y = np.asarray(y, dtype=float)
    if len(y) < 2 * m:
        raise ValueError(f"need at least two seasons ({2 * m} points), got {len(y)}")
    level, trend, season = _init(y, m)
    season = list(season)
    sse = 0.0
    for t in range(m, len(y)):
        s_old = season[t - m]
        fc = level + phi * trend + s_old
        sse += (y[t] - fc) ** 2
        new_level = alpha * (y[t] - s_old) + (1 - alpha) * (level + phi * trend)
        trend = beta * (new_level - level) + (1 - beta) * phi * trend
        level = new_level
        season.append(gamma * (y[t] - level) + (1 - gamma) * s_old)
    n = len(y)
    out = []
    damp = 0.0
    for h in range(1, horizon + 1):
        damp += phi ** h
        out.append(level + damp * trend + season[n - m + (h - 1) % m])
    return np.array(out), sse


def fit_forecast(y: Sequence[float], m: int = 12, horizon: int = 3) -> Tuple[np.ndarray, dict]:
    """Grid-search the weights on one-step error, then forecast. Forecasts are floored at 0."""
    best = None
    for a, b, g, p in product(GRID_ALPHA, GRID_BETA, GRID_GAMMA, GRID_PHI):
        fc, sse = holt_winters(y, m, a, b, g, p, horizon)
        if best is None or sse < best[0]:
            best = (sse, fc, dict(alpha=a, beta=b, gamma=g, phi=p))
    return np.maximum(best[1], 0.0), best[2]


def backtest(actuals: pd.Series, m: int = 12, lags: Sequence[int] = (1, 2, 3),
             min_train: Optional[int] = None) -> pd.DataFrame:
    """Rolling-origin backtest. ``actuals`` is indexed by month (ascending). At each origin
    (the last month known) the model is refit and forecasts ``lags`` months ahead.
    Returns one row per origin and lag: origin, month, lag, forecast, actual."""
    min_train = min_train or 2 * m
    y = actuals.to_numpy(dtype=float)
    months = list(actuals.index)
    rows = []
    for end in range(min_train, len(y)):          # data known: y[:end]; origin = months[end-1]
        fc, _ = fit_forecast(y[:end], m, max(lags))
        for lag in lags:
            t = end + lag - 1
            if t < len(y):
                rows.append(dict(origin=months[end - 1], month=months[t], lag=lag,
                                 forecast=float(fc[lag - 1]), actual=float(y[t])))
    return pd.DataFrame(rows, columns=["origin", "month", "lag", "forecast", "actual"])
