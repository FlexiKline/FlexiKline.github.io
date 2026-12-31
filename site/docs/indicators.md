---
sidebar_position: 4
title: Indicators
---

# Indicators

Everything drawn on the chart is an indicator, including the candles and the time axis. `flexi_kline` ships the two base indicators, `CandleIndicator` and `TimeIndicator`. Technical indicators come from [flexi_kline_indicators](https://pub.dev/packages/flexi_kline_indicators), or from your own code.

## Built-in technical indicators

```bash
flutter pub add flexi_kline_indicators
```

| Pane | Indicator | Key | Draws |
| --- | --- | --- | --- |
| Main | `VolumeIndicator` | `volumeIndicatorKey` | Volume bars under the candles |
| Main | `MAIndicator` | `maIndicatorKey` | Moving averages of the close |
| Sub | `VolMaIndicator` | `volMaIndicatorKey` | Volume bars and their moving averages |
| Sub | `MACDIndicator` | `macdIndicatorKey` | DIF, DEA and the histogram |

## Declare, then activate \{#declare-then-activate}

Declaring an indicator on the widget makes it available. It is drawn only after it is activated.

```dart
FlexiKlineWidget(
  controller: controller,
  candle: candle,
  time: time,
  mainIndicators: [VolumeIndicator(), MAIndicator()],
  subIndicators: [MACDIndicator(), VolMaIndicator()],
);
```

Activate or deactivate at runtime, for example from an indicator menu:

```dart
controller.showMainIndicator(maIndicatorKey);
controller.hideMainIndicator(maIndicatorKey);
controller.showSubIndicator(macdIndicatorKey);
controller.hideSubIndicator(macdIndicatorKey);
```

The active set is part of `FlexiKlineConfig`, so it is saved and restored with the rest of the configuration. To choose what is active on first launch, override the defaults in your configuration:

```dart
class AppKlineConfiguration with FlexiKlineConfigurationMixin {
  @override
  MainPaintObjectIndicator genMainIndicator([MainPaintObjectIndicator<Indicator>? mainIndicator]) {
    final main = super.genMainIndicator(mainIndicator);
    if (mainIndicator != null) return main; // keep what the user saved
    return main.copyWith(children: {volumeIndicatorKey, maIndicatorKey});
  }

  @override
  Set<IIndicatorKey> genSubIndicators([Set<IIndicatorKey>? sub]) {
    return sub ?? {macdIndicatorKey};
  }

  // theme, getConfig and setConfig as in Getting started
}
```

## Parameters

Indicators are plain configuration objects. Pass the values you want to change; each one round-trips through `toJson` and `fromJson`.

```dart
MAIndicator(
  calcParam: const [
    PeriodParam(period: 7, color: Color(0xFFDD93E2)),
    PeriodParam(period: 25, color: Color(0xFFFCA744), lineWidth: 2),
  ],
);

MACDIndicator(
  calcParam: const MACDParam(s: 8, l: 21, m: 5),
  barWidthRatio: 0.6,
);
```

Changing a calculation parameter (`calcParam`) recomputes the series. Changing only colors, labels or line widths repaints without recomputing.

To let users edit parameters and keep them, implement `IIndicatorConfig`: it supplies `candle`, `time`, `mainIndicators` and `subIndicators` to the widget and stores each indicator under its key. Rebuild the widget (for example with a `ListenableBuilder`) after a parameter changes.

## Custom indicators

There are three kinds. Each kind has an indicator class for the serializable configuration and a paint object for the runtime drawing.

| Kind | Indicator | Paint object | Use for |
| --- | --- | --- | --- |
| Direct | `DirectIndicator` | `DirectPaintObject` | Drawing straight from the candles |
| Computed | `ComputedIndicator` | `ComputedPaintObject` | Values precomputed by an `IndicatorCalculator`, such as averages and oscillators |
| External | `ExternalIndicator` | `ExternalPaintObject` | Business data such as order lines and trade marks |

An external indicator that draws data from your app:

```dart
const ordersIndicatorKey = ExternalIndicatorKey('orders', label: 'Orders');

class OrdersIndicator extends ExternalIndicator {
  OrdersIndicator()
      : super(
          key: ordersIndicatorKey,
          height: defaultSubIndicatorHeight,
          padding: defaultMainIndicatorPadding,
        );

  @override
  OrdersPaintObject createPaintObject() => OrdersPaintObject();
}

class OrdersPaintObject extends ExternalPaintObject<OrdersIndicator> {
  @override
  void loadBusinessData() {
    // Fetch the orders of the current symbol, then call setState() to repaint.
  }

  @override
  MinMax? computeVisibleMinMax(int start, int end) => null; // does not affect the price range

  @override
  void paint(Canvas canvas, Size size) {
    // Draw one line per order.
  }
}
```

Add `OrdersIndicator()` to `mainIndicators`. External indicators are active as soon as they are declared.

The lifecycle callbacks, the paint and interaction entry points, and a full computed indicator with its calculator are described in the [flexi_kline README](https://github.com/FlexiKline/FlexiKline/blob/main/packages/flexi_kline/README.md#indicators).

## API reference

- [flexi_kline_indicators API](https://pub.dev/documentation/flexi_kline_indicators/latest/)
- [Indicator](https://pub.dev/documentation/flexi_kline/latest/flexi_kline/Indicator-class.html)
- [ExternalPaintObject](https://pub.dev/documentation/flexi_kline/latest/flexi_kline/ExternalPaintObject-class.html)
