from __future__ import annotations

import numpy as np
import pandas as pd
import pytest

from ppsim.forecasting import backtest, fit_forecast, holt_winters


def test_flat_series_forecasts_the_level():
    fc, _ = fit_forecast([100.0] * 36, m=12, horizon=3)
    assert fc == pytest.approx([100.0, 100.0, 100.0])


def test_repeating_season_is_reproduced():
    season = [80, 90, 100, 110, 120, 130, 120, 110, 100, 90, 80, 70]
    fc, _ = fit_forecast(season * 3, m=12, horizon=3)
    assert fc == pytest.approx(season[:3])


def test_linear_trend_hand_check():
    # y = 10 + t, no season: the start trend is exactly 1 per period, and with alpha=1,
    # beta=0, gamma=0, phi=1 the one-step forecasts are exact.
    y = [10.0 + t for t in range(24)]
    fc, sse = holt_winters(y, 12, alpha=1.0, beta=0.0, gamma=0.0, phi=1.0, horizon=2)
    assert sse == pytest.approx(0.0, abs=1e-9)
    assert fc == pytest.approx([34.0, 35.0])


def test_needs_two_seasons():
    with pytest.raises(ValueError):
        holt_winters([1.0] * 20, 12, 0.2, 0.1, 0.1, 1.0, 1)


def test_backtest_rows_and_no_lookahead():
    idx = pd.period_range("2023-01", periods=30, freq="M")
    s = pd.Series([100.0] * 30, index=idx)
    bt = backtest(s, lags=(1, 2, 3))
    # origins: months 24..29 known (end = 24..29); lags past the data are dropped
    assert len(bt) == 6 + 5 + 4
    assert (bt["month"] > bt["origin"]).all()
    lag2 = bt[bt["lag"] == 2].iloc[0]
    assert lag2["month"] == idx[25] and lag2["origin"] == idx[23]
    assert np.allclose(bt["forecast"], 100.0)
