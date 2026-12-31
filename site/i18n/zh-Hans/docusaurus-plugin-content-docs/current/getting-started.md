---
sidebar_position: 2
title: 快速开始
---

# 快速开始

本页安装 `flexi_kline`，并画出第一张 K 线图。

## 安装

```bash
flutter pub add flexi_kline flexi_formatter
```

`flexi_formatter` 提供描述 K 线周期所需的 `TimeUnit`。也可以自己把两者写进 `pubspec.yaml`，再执行 `flutter pub get`：

```yaml
dependencies:
  flexi_kline: 2.9.2
  flexi_formatter: ^2.1.0
```

2.x 仍处于重构阶段，任何 2.x 版本都可能包含不兼容改动，[CHANGELOG](https://pub.dev/packages/flexi_kline/changelog) 中会以 `(Breaking Changes)` 标出。请固定为你测试过的版本，升级前先读 CHANGELOG。

## 三个部分

一张图需要三个对象：

1. **配置**（`IConfiguration`）：提供主题并保存图表配置。混入 `FlexiKlineConfigurationMixin` 获得默认实现，再实现 `theme`、`getConfig` 和 `setConfig`。
2. **控制器**（`FlexiKlineController`）：持有数据、布局和运行时状态。
3. **组件**（`FlexiKlineWidget`）：绘制图表。`candle` 和 `time` 必填，主区和副区指标可选。

## 最小应用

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
    controller.replaceKlineData(spec, loadCandles()); // 最旧的在前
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
  IFlexiKlineTheme get theme => const AppKlineTheme(); // 实现 IFlexiKlineTheme

  @override
  Map<String, dynamic>? getConfig(String key) => _store[key];

  @override
  Future<bool> setConfig(String key, Map<String, dynamic> value) async {
    _store[key] = value;
    return true;
  }
}
```

`loadCandles()` 代表你自己的数据来源，返回按时间升序排列的 `CandleModel` 列表，见 [数据接入](./data.md)。`AppKlineTheme` 实现 `IFlexiKlineTheme` 的各个颜色 getter，见 [样式与配置](./configuration.md#theme)。

上面的配置只存在内存里。实际应用中，请用 `shared_preferences` 等持久化存储实现 `getConfig` 和 `setConfig`。

包含主题和随机数据生成的完整可运行版本见 [example/main.dart](https://github.com/FlexiKline/FlexiKline/blob/main/packages/flexi_kline/example/main.dart)。

## 控制器参数

```dart
controller = FlexiKlineController(
  configuration: AppKlineConfiguration(),
  subIndicatorMaxCount: defaultSubIndicatorMaxCount,
  klineDataCacheCapacity: 3,
  calculationInterval: const Duration(milliseconds: 200),
);
```

- `subIndicatorMaxCount`：同时最多显示几个副区。
- `klineDataCacheCapacity`：缓存多少组数据（交易对与周期的组合），切回时无需重新加载。
- `calculationInterval`：实时数据频繁到达时合并指标计算，默认 500 ms。

## 下一步

- [数据接入](./data.md)：加载历史数据并处理实时更新。
- [指标](./indicators.md)：添加 MA、MACD 等指标。

## API 参考

- [FlexiKlineController](https://pub.dev/documentation/flexi_kline/latest/flexi_kline/FlexiKlineController-class.html)
- [FlexiKlineWidget](https://pub.dev/documentation/flexi_kline/latest/flexi_kline/FlexiKlineWidget-class.html)
- [flexi_kline API](https://pub.dev/documentation/flexi_kline/latest/)
