---
sidebar_position: 3
title: 数据接入
---

# 数据接入

控制器为每个 `KlineSpec`（交易对加周期）保存一组数据。业务侧从自己的接口或 WebSocket 拿到 K 线，通过四个入口交给控制器。

## K 线

`CandleModel` 是参考实现的 K 线模型：

```dart
CandleModel(
  timestamp: 1719792000000, // 开盘时间，毫秒时间戳
  open: '61250.5',
  high: '61420.0',
  low: '61180.2',
  close: '61390.8',
  volume: '152.37',
  turnover: '9342871.55', // 可选
  confirmed: false, // 这根 K 线仍在更新时为 false
);
```

价格和成交量字段接受 `num`、`String`、`Decimal` 或 `BigInt`，加入时统一转换。标签按 `KlineSpec` 的精度格式化，图上不会出现浮点尾数。

如果业务已有自己的 K 线类，可以让它实现 `ICandleModel`，不必转换成 `CandleModel`。

**传入的每个列表都必须按时间升序排列，最旧的在前。** 框架不做排序，debug 构建会断言顺序。

## 规格

```dart
import 'package:flexi_formatter/date_time.dart' show TimeUnit;

const spec = KlineSpec(
  symbol: 'BTC-USDT',
  interval: FlexiTimeInterval(15, TimeUnit.minute),
  precision: 2, // 标签使用的价格精度
  limit: 200, // 分页条数，供你自己的请求使用
);
```

## 入口

| 方法 | 用途 |
| --- | --- |
| `switchKlineData(spec)` | 把 `spec` 设为当前数据。命中缓存并已显示时返回 `true` |
| `replaceKlineData(spec, list)` | 首次加载和整体刷新。替换全部数据并重算指标 |
| `updateLatestKlineData(spec, list)` | 最新一端的实时更新，例如来自 WebSocket |
| `prependHistoryKlineData(spec, list)` | 把更早的历史数据插到头部 |

`spec` 与当前数据不一致的更新会被忽略，所以用户已经离开的交易对迟到的响应不会造成影响。

```dart
Future<void> openSymbol(KlineSpec spec) async {
  if (controller.switchKlineData(spec)) return; // 命中缓存，已在屏幕上
  final candles = await api.fetchCandles(spec); // 最旧的在前
  controller.replaceKlineData(spec, candles);
}

void onTick(KlineSpec spec, CandleModel latest) {
  controller.updateLatestKlineData(spec, [latest]);
}
```

`api.fetchCandles` 和 `onTick` 代表你自己的数据层。

## 加载历史 \{#loading-history}

用户平移到接近已加载的最旧 K 线时，控制器会调用 `onLoadMoreCandles`。传入的 `spec` 中 `from` 是已加载最旧 K 线的时间戳，请求可以从这里往前翻页。

```dart
controller.onLoadMoreCandles = (spec) async {
  final older = await api.fetchCandlesBefore(spec.symbol, spec.interval, spec.from);
  controller.prependHistoryKlineData(spec, older); // 传空列表只结束加载状态
};
```

传入空列表会结束加载状态；请求失败时调用 `controller.stopLoading(spec: spec)`。自动加载由 `SettingConfig.autoLoadMoreData` 控制，默认开启；触发的时机由 `GestureConfig.loadMoreWhenNoEnoughCandles` 和 `loadMoreWhenNoEnoughDistance` 决定。

## 跳转到日期

```dart
final index = await controller.moveToDateTime(DateTime.utc(2024, 6, 15));
```

`moveToDateTime` 移动到不晚于给定时间的最近一根已加载 K 线，并返回它的下标；无法移动时返回 `null`。蜡烛指标默认在目标 K 线上方显示日期气泡，传 `showDateMark: false` 可以不显示。

## 读取数据

`controller.klineData.list` 的顺序与输入相同：`list.first` 是最旧的 K 线，`list.last` 是最新的。

## API 参考

- [KlineSpec](https://pub.dev/documentation/flexi_kline/latest/flexi_kline/KlineSpec-class.html)
- [CandleModel](https://pub.dev/documentation/flexi_kline/latest/flexi_kline/CandleModel-class.html)
- [ICandleModel](https://pub.dev/documentation/flexi_kline/latest/flexi_kline/ICandleModel-class.html)
- [FlexiKlineController](https://pub.dev/documentation/flexi_kline/latest/flexi_kline/FlexiKlineController-class.html)
