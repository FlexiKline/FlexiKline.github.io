---
sidebar_position: 1
title: 简介
---

# 简介

FlexiKline 是面向股票、数字货币行情的 Flutter K 线图表框架。图表本身是一个小内核，指标、绘图工具、样式和手势都是扩展点，由业务侧按需组合。

## 特性

- **指标框架**：指标分为 direct、computed、external 三类。计算与绘制分离，计算器可以单独测试。
- **绘图工具框架**：实现 `DrawObject` 即可定义自己的图形和命中判断，也可以直接用 `flexi_kline_draw_tools` 中的现成工具。
- **全部可配置**：样式、参数、指标和绘图都可以序列化为 JSON，何时保存由业务侧决定。
- **主副区**：一个主区，下方叠放副区，运行时可调整高度，支持全屏和横屏布局。
- **手势**：支持触摸、鼠标、触控板和键盘。惯性平移、双指或滚轮缩放、十字线、价格轴缩放、调整区域高度；放在可滚动容器中也能使用。
- **平台**：Android、iOS、Web、macOS、Windows、Linux。

## 包

| 包 | 用途 |
| --- | --- |
| [flexi_kline](https://pub.dev/packages/flexi_kline) | 核心：控制器、组件、数据、配置、蜡烛与时间轴指标，以及指标和绘图框架 |
| [flexi_kline_indicators](https://pub.dev/packages/flexi_kline_indicators) | 现成指标：VOL、MA、VOLMA、MACD |
| [flexi_kline_draw_tools](https://pub.dev/packages/flexi_kline_draw_tools) | 现成绘图工具：趋势线、通道、斐波那契、波浪 |
| [flexi_painting](https://pub.dev/packages/flexi_painting) | 绘制基础组件（带缓存的标签、图形、批量绘制）。`flexi_kline` 会重新导出它 |

大多数应用依赖 `flexi_kline`，再按需加上指标包和绘图工具包。`flexi_painting` 也可以单独用于其他自绘组件。

## 架构

![FlexiKline 架构](/img/architecture.png)

## 环境要求

- Flutter SDK >= 3.41.0
- Dart SDK >= 3.11.0

这些包不导入 `material.dart` 和 `cupertino.dart`，可以搭配 Material、`material_ui` 使用，也可以都不用。

## 下一步

- [快速开始](./getting-started.md)：安装并画出第一张图。
- [数据接入](./data.md)：接入历史数据和实时数据。
- [指标](./indicators.md) 与 [绘图工具](./draw-tools.md)：在蜡烛之上叠加分析。
- [样式与配置](./configuration.md)：主题、样式与保存。

完整的多平台应用在仓库的 [apps/demo](https://github.com/FlexiKline/FlexiKline/tree/main/apps/demo)。

## API 参考

- [flexi_kline API](https://pub.dev/documentation/flexi_kline/latest/)
