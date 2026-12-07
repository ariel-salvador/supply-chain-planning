-- Statistical forecast (additive Holt-Winters, damped trend) backtested month by month:
-- what it said 1, 2 and 3 months ahead vs the orders that came (scripts/plan_from_erp.py).
select origin, month, lag, stat_forecast_kg, ordered_kg from forecast_backtest
