---
sidebar_position: 2
title: Getting started
---

# Getting started

This page installs `flexi_kline` and renders a first candlestick chart.

## Install

```bash
flutter pub add flexi_kline flexi_formatter
```

`flexi_formatter` provides `TimeUnit`, which you need to describe a candle interval. Or add both to `pubspec.yaml` yourself and run `flutter pub get`:

```yaml
dependencies:
  flexi_kline: 2.9.2
  flexi_formatter: ^2.1.0
```

The 2.x line is still being refactored, and any 2.x release may contain breaking changes. Each one is marked `(Breaking Changes)` in the [CHANGELOG](https://pub.dev/packages/flexi_kline/changelog). Pin the version you have tested and read the changelog before upgrading.

## Three parts

A chart needs three objects:

1. **A configuration** (`IConfiguration`): provides the theme and stores the chart config. Mix in `FlexiKlineConfigurationMixin` for the defaults and implement `theme`, `getConfig` and `setConfig`.
2. **A controller** (`FlexiKlineController`): owns the data, the layout and the runtime state.
3. **A widget** (`FlexiKlineWidget`): paints the chart. `candle` and `time` are required; main and sub pane indicators are optional.

## Minimal app

```dart
import 'package:flexi_formatter/date_time.dart' show TimeUnit;
import 'package:flexi_kline/flexi_kline.dart';
import 'package:flutter/widgets.dart';

class KlinePage extends StatefulWidget {
  const KlinePage({super.key});

  @override
  State<KlinePage> createState() => _KlinePageState();
}

class _KlinePageState extends State<KlinePage> {
  static const spec = KlineSpec(
    symbol: 'BTC-USDT',
    interval: FlexiTimeInterval(1, TimeUnit.hour),
  );

  late final FlexiKlineController controller;
  final candle = CandleIndicator();
  final time = TimeIndicator(position: DrawPosition.bottom);

  @override
  void initState() {
    super.initState();
    controller = FlexiKlineController(configuration: AppKlineConfiguration());
    controller.switchKlineData(spec);
    controller.replaceKlineData(spec, loadCandles()); // oldest first
  }

  @override
  void dispose() {
    controller.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return FlexiKlineWidget(
      controller: controller,
      candle: candle,
      time: time,
    );
  }
}

class AppKlineConfiguration with FlexiKlineConfigurationMixin {
  final Map<String, Map<String, dynamic>> _store = {};

  @override
  IFlexiKlineTheme get theme => const AppKlineTheme(); // implements IFlexiKlineTheme

  @override
  Map<String, dynamic>? getConfig(String key) => _store[key];

  @override
  Future<bool> setConfig(String key, Map<String, dynamic> value) async {
    _store[key] = value;
    return true;
  }
}
```

`loadCandles()` stands for your own data source. It returns a list of `CandleModel` in ascending time order; see [Data](./data.md). `AppKlineTheme` implements the color getters of `IFlexiKlineTheme`; see [Configuration](./configuration.md#theme).

The configuration above keeps everything in memory. In a real app, back `getConfig` and `setConfig` with persistent storage such as `shared_preferences`.

The complete runnable version, with a theme and a random-walk data generator, is [example/main.dart](https://github.com/FlexiKline/FlexiKline/blob/main/packages/flexi_kline/example/main.dart).

## Controller options

```dart
controller = FlexiKlineController(
  configuration: AppKlineConfiguration(),
  subIndicatorMaxCount: defaultSubIndicatorMaxCount,
  klineDataCacheCapacity: 3,
  calculationInterval: const Duration(milliseconds: 200),
);
```

- `subIndicatorMaxCount`: how many sub panes can be shown at once.
- `klineDataCacheCapacity`: how many data sets (symbol and interval pairs) stay cached, so switching back does not reload.
- `calculationInterval`: coalesces indicator calculation when real-time updates arrive often. The default is 500 ms.

## Next steps

- [Data](./data.md): load history and apply real-time updates.
- [Indicators](./indicators.md): add MA, MACD and others.

## API reference

- [FlexiKlineController](https://pub.dev/documentation/flexi_kline/latest/flexi_kline/FlexiKlineController-class.html)
- [FlexiKlineWidget](https://pub.dev/documentation/flexi_kline/latest/flexi_kline/FlexiKlineWidget-class.html)
- [flexi_kline API](https://pub.dev/documentation/flexi_kline/latest/)
