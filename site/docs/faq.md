---
sidebar_position: 7
title: FAQ
---

# FAQ

## Where is the demo source code?

The multi-platform demo app is [apps/demo](https://github.com/FlexiKline/FlexiKline/tree/main/apps/demo) in the FlexiKline repository. It covers the full K-line page, landscape layout, a mini K-line, drawing tools and the painting primitives, using generated data. The same app runs in the browser in the Examples section of this site.

Each package also has a single-file app that runs on its own:

- [flexi_kline/example/main.dart](https://github.com/FlexiKline/FlexiKline/blob/main/packages/flexi_kline/example/main.dart): configuration, theme and generated candles
- [flexi_kline_indicators/example/main.dart](https://github.com/FlexiKline/FlexiKline/blob/main/packages/flexi_kline_indicators/example/main.dart): volume and MA on by default
- [flexi_kline_draw_tools/example/main.dart](https://github.com/FlexiKline/FlexiKline/blob/main/packages/flexi_kline_draw_tools/example/main.dart): a toolbar that starts drawing tools

## Do I have to write the main and sub pane indicators myself?

No. Add [flexi_kline_indicators](https://pub.dev/packages/flexi_kline_indicators), declare the indicators on `FlexiKlineWidget`, then activate them with `showMainIndicator` or `showSubIndicator`. To have some on by default, override `genMainIndicator` and `genSubIndicators` in your configuration. See [Indicators](./indicators.md#declare-then-activate).

## I declared an indicator but nothing is drawn.

Declaring only makes an indicator available. Direct and computed indicators are drawn after they are activated, either by `controller.showMainIndicator(key)` / `showSubIndicator(key)` or by being in the saved active set. External indicators are active as soon as they are declared.

## How do I save the user's settings?

Call `controller.storeFlexiKlineConfig()` when the user changes settings or before the page closes. It writes through `setConfig` of your configuration, so back `getConfig` and `setConfig` with persistent storage. Drawings are saved automatically. See [Configuration](./configuration.md#saving-and-syncing).

## The candles are drawn in the wrong order.

Every list passed to `replaceKlineData`, `updateLatestKlineData` and `prependHistoryKlineData` must be in ascending time order, oldest first. The library does not sort, and debug builds assert the order. Many exchange APIs return the newest candle first; reverse such lists before passing them.

## How do I load more history when the user scrolls back?

Set `controller.onLoadMoreCandles`. It is called with a `KlineSpec` whose `from` is the oldest loaded timestamp; fetch older candles and pass them to `prependHistoryKlineData`. See [Data](./data.md#loading-history).

## Can I use it without Material?

Yes. The packages do not import `material.dart` or `cupertino.dart`. They work in a Material app, with `material_ui`, or in a plain `WidgetsApp`, as the package examples do.

## Can the chart sit inside a scroll view?

Yes. The gestures work inside scrollable containers. The thresholds that decide whether a drag belongs to the chart or to the scroll view are in `GestureConfig`.

## Which version should I use?

The 2.x line is still being refactored, and any 2.x release, patch releases included, may contain breaking changes. Pin the exact version you tested, for example `flexi_kline: 2.9.2`, and read the [CHANGELOG](https://pub.dev/packages/flexi_kline/changelog) before upgrading. `flexi_kline_indicators` and `flexi_kline_draw_tools` share the major and minor version of the `flexi_kline` they require.

## Where do I report a bug or ask a question?

Open an issue at [FlexiKline/FlexiKline](https://github.com/FlexiKline/FlexiKline/issues). Include the package versions, the platform and a minimal code sample.

## API reference

- [flexi_kline](https://pub.dev/documentation/flexi_kline/latest/)
- [flexi_kline_indicators](https://pub.dev/documentation/flexi_kline_indicators/latest/)
- [flexi_kline_draw_tools](https://pub.dev/documentation/flexi_kline_draw_tools/latest/)
- [flexi_painting](https://pub.dev/documentation/flexi_painting/latest/)
