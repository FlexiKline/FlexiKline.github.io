---
sidebar_position: 1
title: Introduction
---

# Introduction

FlexiKline is a Flutter candlestick (K-line) chart framework for stock and crypto markets. The chart itself is a small core; indicators, drawing tools, styles and gestures are extension points that your app composes as needed.

## Features

- **Indicator framework**: three kinds of indicators (direct, computed, external). Calculation is separate from painting, so a calculator can be tested on its own.
- **Drawing tool framework**: implement a `DrawObject` for your own shape and hit test, or use the ready-made tools in `flexi_kline_draw_tools`.
- **Configurable**: styles, parameters, indicators and drawings serialize to JSON. Your app decides when to persist them.
- **Main and sub panes**: one main pane with sub panes stacked below it, resizable at runtime, with fullscreen and landscape layouts.
- **Gestures**: touch, mouse, trackpad and keyboard. Pan with inertia, pinch or wheel zoom, crosshair, price-axis scaling and pane resizing. The chart also works inside scrollable containers.
- **Platforms**: Android, iOS, Web, macOS, Windows and Linux.

## Packages

| Package | Purpose |
| --- | --- |
| [flexi_kline](https://pub.dev/packages/flexi_kline) | Core: controller, widget, data, configuration, the candle and time-axis indicators, and the indicator and drawing frameworks |
| [flexi_kline_indicators](https://pub.dev/packages/flexi_kline_indicators) | Ready-made indicators: VOL, MA, VOLMA, MACD |
| [flexi_kline_draw_tools](https://pub.dev/packages/flexi_kline_draw_tools) | Ready-made drawing tools: trend lines, channels, Fibonacci, waves |
| [flexi_painting](https://pub.dev/packages/flexi_painting) | Painting primitives (cached labels, shapes, batched drawing). `flexi_kline` re-exports it |

Most apps depend on `flexi_kline` and add the indicator and drawing packages they need. `flexi_painting` is useful on its own for other custom-drawn widgets.

## Architecture

![FlexiKline architecture](/img/architecture.png)

## Requirements

- Flutter SDK >= 3.41.0
- Dart SDK >= 3.11.0

The packages do not import `material.dart` or `cupertino.dart`, so they work with Material, with `material_ui`, or with neither.

## Next steps

- [Getting started](./getting-started.md): install the package and render a first chart.
- [Data](./data.md): feed history and real-time candles.
- [Indicators](./indicators.md) and [Drawing tools](./draw-tools.md): add analysis on top of the candles.
- [Configuration](./configuration.md): themes, styles and persistence.

A complete multi-platform app lives in [apps/demo](https://github.com/FlexiKline/FlexiKline/tree/main/apps/demo) of the repository.

## API reference

- [flexi_kline API](https://pub.dev/documentation/flexi_kline/latest/)
