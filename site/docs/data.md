---
sidebar_position: 3
title: Data
---

# Data

The controller holds one data set per `KlineSpec` (a symbol and an interval). Your app fetches candles from its own API or WebSocket and hands them to the controller through four entry points.

## Candles

`CandleModel` is the reference candle model:

```dart
CandleModel(
  timestamp: 1719792000000, // open time, milliseconds since epoch
  open: '61250.5',
  high: '61420.0',
  low: '61180.2',
  close: '61390.8',
  volume: '152.37',
  turnover: '9342871.55', // optional
  confirmed: false, // false while the candle is still updating
);
```

Price and volume fields accept `num`, `String`, `Decimal` or `BigInt` and are converted when the candle is added. Labels are formatted with the precision of the `KlineSpec`, so floating-point tails do not show on the chart.

If your app already has its own candle class, implement `ICandleModel` on it instead of converting to `CandleModel`.

**Every list you pass must be in ascending time order, oldest first.** The library does not sort the data, and debug builds assert the order.

## Spec

```dart
import 'package:flexi_formatter/date_time.dart' show TimeUnit;

const spec = KlineSpec(
  symbol: 'BTC-USDT',
  interval: FlexiTimeInterval(15, TimeUnit.minute),
  precision: 2, // price precision used by labels
  limit: 200, // page size, for your own requests
);
```

## Entry points

| Method | Use it for |
| --- | --- |
| `switchKlineData(spec)` | Make `spec` the current data set. Returns `true` when cached data was found and shown |
| `replaceKlineData(spec, list)` | First load and full refresh. Replaces everything and recomputes indicators |
| `updateLatestKlineData(spec, list)` | Real-time updates at the latest end, for example from a WebSocket |
| `prependHistoryKlineData(spec, list)` | Older history inserted at the head |

An update whose `spec` does not match the current data set is ignored, so a late response for a symbol the user already left does no harm.

```dart
Future<void> openSymbol(KlineSpec spec) async {
  if (controller.switchKlineData(spec)) return; // cache hit, already on screen
  final candles = await api.fetchCandles(spec); // oldest first
  controller.replaceKlineData(spec, candles);
}

void onTick(KlineSpec spec, CandleModel latest) {
  controller.updateLatestKlineData(spec, [latest]);
}
```

`api.fetchCandles` and `onTick` stand for your own data layer.

## Loading history \{#loading-history}

When the user pans close to the oldest loaded candle, the controller calls `onLoadMoreCandles`. The `spec` it passes has `from` set to the timestamp of the oldest loaded candle, so your request can page backwards from there.

```dart
controller.onLoadMoreCandles = (spec) async {
  final older = await api.fetchCandlesBefore(spec.symbol, spec.interval, spec.from);
  controller.prependHistoryKlineData(spec, older); // an empty list just ends loading
};
```

Passing an empty list ends the loading state. If a request fails, call `controller.stopLoading(spec: spec)`. Automatic loading is controlled by `SettingConfig.autoLoadMoreData` and is on by default. How early it triggers is set by `GestureConfig.loadMoreWhenNoEnoughCandles` and `loadMoreWhenNoEnoughDistance`.

## Jumping to a date

```dart
final index = await controller.moveToDateTime(DateTime.utc(2024, 6, 15));
```

`moveToDateTime` moves to the latest loaded candle that is not later than the given time and returns its index, or `null` when it cannot move. By default the candle indicator shows a date bubble above the target candle; pass `showDateMark: false` to skip it.

## Reading the data

`controller.klineData.list` keeps the same order as your input: `list.first` is the oldest candle and `list.last` is the latest.

## API reference

- [KlineSpec](https://pub.dev/documentation/flexi_kline/latest/flexi_kline/KlineSpec-class.html)
- [CandleModel](https://pub.dev/documentation/flexi_kline/latest/flexi_kline/CandleModel-class.html)
- [ICandleModel](https://pub.dev/documentation/flexi_kline/latest/flexi_kline/ICandleModel-class.html)
- [FlexiKlineController](https://pub.dev/documentation/flexi_kline/latest/flexi_kline/FlexiKlineController-class.html)
