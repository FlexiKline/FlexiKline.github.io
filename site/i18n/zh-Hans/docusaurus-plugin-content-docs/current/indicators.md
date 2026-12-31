---
sidebar_position: 4
title: 指标
---

# 指标

图上画的一切都是指标，蜡烛和时间轴也不例外。`flexi_kline` 自带两个基础指标 `CandleIndicator` 和 `TimeIndicator`；技术指标来自 [flexi_kline_indicators](https://pub.dev/packages/flexi_kline_indicators)，或者由你自己实现。

## 内置技术指标

```bash
flutter pub add flexi_kline_indicators
```

| 区域 | 指标 | Key | 绘制内容 |
| --- | --- | --- | --- |
| 主区 | `VolumeIndicator` | `volumeIndicatorKey` | 蜡烛下方的成交量柱 |
| 主区 | `MAIndicator` | `maIndicatorKey` | 收盘价移动平均线 |
| 副区 | `VolMaIndicator` | `volMaIndicatorKey` | 成交量柱及其均线 |
| 副区 | `MACDIndicator` | `macdIndicatorKey` | DIF、DEA 和柱状图 |

## 先声明，再激活 \{#declare-then-activate}

在组件上声明指标，只是让它可用；激活之后才会绘制。

```dart
FlexiKlineWidget(
  controller: controller,
  candle: candle,
  time: time,
  mainIndicators: [VolumeIndicator(), MAIndicator()],
  subIndicators: [MACDIndicator(), VolMaIndicator()],
);
```

运行时激活或关闭，例如在指标菜单里：

```dart
controller.showMainIndicator(maIndicatorKey);
controller.hideMainIndicator(maIndicatorKey);
controller.showSubIndicator(macdIndicatorKey);
controller.hideSubIndicator(macdIndicatorKey);
```

激活集合是 `FlexiKlineConfig` 的一部分，随其余配置一起保存和恢复。要指定首次启动时激活哪些指标，在配置中覆写默认值：

```dart
class AppKlineConfiguration with FlexiKlineConfigurationMixin {
  @override
  MainPaintObjectIndicator genMainIndicator([MainPaintObjectIndicator<Indicator>? mainIndicator]) {
    final main = super.genMainIndicator(mainIndicator);
    if (mainIndicator != null) return main; // 保留用户已保存的设置
    return main.copyWith(children: {volumeIndicatorKey, maIndicatorKey});
  }

  @override
  Set<IIndicatorKey> genSubIndicators([Set<IIndicatorKey>? sub]) {
    return sub ?? {macdIndicatorKey};
  }

  // theme、getConfig、setConfig 同快速开始
}
```

## 参数

指标是普通的配置对象，只传要改的值即可；每个指标都可以通过 `toJson` 和 `fromJson` 往返。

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

改计算参数（`calcParam`）会重算整段数据；只改颜色、标签或线宽只会重绘，不会重算。

要让用户编辑参数并保存，实现 `IIndicatorConfig`：它向组件提供 `candle`、`time`、`mainIndicators` 和 `subIndicators`，并按 key 保存每个指标。参数变化后重建组件（例如用 `ListenableBuilder`）。

## 自定义指标

指标分三类。每一类都有一个指标类保存可序列化的配置，一个绘制对象负责运行时绘制。

| 类型 | 指标 | 绘制对象 | 适用于 |
| --- | --- | --- | --- |
| Direct | `DirectIndicator` | `DirectPaintObject` | 直接根据 K 线绘制 |
| Computed | `ComputedIndicator` | `ComputedPaintObject` | 由 `IndicatorCalculator` 预先计算的数值，例如均线和震荡指标 |
| External | `ExternalIndicator` | `ExternalPaintObject` | 业务数据，例如委托线和成交标记 |

一个绘制业务数据的 external 指标：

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
    // 拉取当前交易对的委托，然后调用 setState() 重绘。
  }

  @override
  MinMax? computeVisibleMinMax(int start, int end) => null; // 不影响价格区间

  @override
  void paint(Canvas canvas, Size size) {
    // 每个委托画一条线。
  }
}
```

把 `OrdersIndicator()` 加入 `mainIndicators` 即可。external 指标声明后立即激活。

生命周期回调、绘制和交互入口，以及带计算器的完整 computed 指标，见 [flexi_kline README](https://github.com/FlexiKline/FlexiKline/blob/main/packages/flexi_kline/README_zh.md)。

## API 参考

- [flexi_kline_indicators API](https://pub.dev/documentation/flexi_kline_indicators/latest/)
- [Indicator](https://pub.dev/documentation/flexi_kline/latest/flexi_kline/Indicator-class.html)
- [ExternalPaintObject](https://pub.dev/documentation/flexi_kline/latest/flexi_kline/ExternalPaintObject-class.html)
