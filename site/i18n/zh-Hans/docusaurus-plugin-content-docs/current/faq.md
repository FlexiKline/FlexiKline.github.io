---
sidebar_position: 7
title: 常见问题
---

# 常见问题

## demo 的源码在哪里？

多平台 demo 应用是 FlexiKline 仓库中的 [apps/demo](https://github.com/FlexiKline/FlexiKline/tree/main/apps/demo)，用生成的数据演示完整 K 线页、横屏布局、迷你 K 线、绘图工具和绘制基础组件。同一个应用也在本站的示例页中以网页形式运行。

每个包还带一个可以单独运行的单文件应用：

- [flexi_kline/example/main.dart](https://github.com/FlexiKline/FlexiKline/blob/main/packages/flexi_kline/example/main.dart)：配置、主题和生成的 K 线
- [flexi_kline_indicators/example/main.dart](https://github.com/FlexiKline/FlexiKline/blob/main/packages/flexi_kline_indicators/example/main.dart)：默认开启成交量和 MA
- [flexi_kline_draw_tools/example/main.dart](https://github.com/FlexiKline/FlexiKline/blob/main/packages/flexi_kline_draw_tools/example/main.dart)：用工具栏启动绘图工具

## 主图和副图指标需要自己写吗？

不需要。添加 [flexi_kline_indicators](https://pub.dev/packages/flexi_kline_indicators)，在 `FlexiKlineWidget` 上声明指标，再用 `showMainIndicator` 或 `showSubIndicator` 激活。要默认开启某些指标，在配置中覆写 `genMainIndicator` 和 `genSubIndicators`。见 [指标](./indicators.md#declare-then-activate)。

## 声明了指标，但图上什么都没画？

声明只是让指标可用。direct 和 computed 指标需要激活后才绘制：调用 `controller.showMainIndicator(key)` / `showSubIndicator(key)`，或者它已在保存的激活集合中。external 指标声明后立即激活。

## 怎样保存用户的设置？

在用户修改设置或页面关闭前调用 `controller.storeFlexiKlineConfig()`。它通过配置的 `setConfig` 写入，所以请用持久化存储实现 `getConfig` 和 `setConfig`。绘图会自动保存。见 [样式与配置](./configuration.md#saving-and-syncing)。

## K 线顺序画反了？

传给 `replaceKlineData`、`updateLatestKlineData` 和 `prependHistoryKlineData` 的每个列表都必须按时间升序排列，最旧的在前。框架不做排序，debug 构建会断言顺序。很多交易所接口先返回最新的 K 线，这类列表传入前要先反转。

## 用户往回拖时怎样加载更多历史？

设置 `controller.onLoadMoreCandles`。回调收到的 `KlineSpec` 中 `from` 是已加载最旧 K 线的时间戳；拉取更早的 K 线后传给 `prependHistoryKlineData`。见 [数据接入](./data.md#loading-history)。

## 不用 Material 可以吗？

可以。这些包不导入 `material.dart` 和 `cupertino.dart`，可以用在 Material 应用里、搭配 `material_ui`，或者像各包示例那样用在普通的 `WidgetsApp` 里。

## 图表能放在滚动视图里吗？

可以。手势在可滚动容器中也能使用，判断一次拖动归图表还是归滚动视图的阈值在 `GestureConfig` 中。

## 该用哪个版本？

2.x 仍处于重构阶段，任何 2.x 版本（包括补丁版本）都可能包含不兼容改动。请固定为测试过的确切版本，例如 `flexi_kline: 2.9.2`，升级前先读 [CHANGELOG](https://pub.dev/packages/flexi_kline/changelog)。`flexi_kline_indicators` 和 `flexi_kline_draw_tools` 的主、次版本号与它们要求的 `flexi_kline` 一致。

## 在哪里报告问题或提问？

在 [FlexiKline/FlexiKline](https://github.com/FlexiKline/FlexiKline/issues) 提 issue，附上各包版本、平台和最小复现代码。

## API 参考

- [flexi_kline](https://pub.dev/documentation/flexi_kline/latest/)
- [flexi_kline_indicators](https://pub.dev/documentation/flexi_kline_indicators/latest/)
- [flexi_kline_draw_tools](https://pub.dev/documentation/flexi_kline_draw_tools/latest/)
- [flexi_painting](https://pub.dev/documentation/flexi_painting/latest/)
