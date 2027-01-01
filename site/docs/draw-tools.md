---
sidebar_position: 5
title: Drawing tools
---

# Drawing tools

Drawings are shapes the user places on the chart, such as trend lines and Fibonacci retracements. `flexi_kline` provides the drawing framework; [flexi_kline_draw_tools](https://pub.dev/packages/flexi_kline_draw_tools) provides a range of ready-made tools.

## Set up

```bash
flutter pub add flexi_kline_draw_tools
```

Drawing needs two things: the tools must be registered, and `DrawConfig.enable` must be `true`. Both can go in your configuration:

```dart
class AppKlineConfiguration with FlexiKlineConfigurationMixin, DrawObjectBuildersConfigMixin {
  @override
  DrawConfig genDrawConfig([DrawConfig? draw]) {
    return super.genDrawConfig(draw).copyWith(enable: true);
  }

  // theme, getConfig and setConfig as in Getting started
}
```

`DrawObjectBuildersConfigMixin` provides every built-in tool. You can also register them on a controller with `registerAllDrawObjectBuilder(controller)`.

## Drawing

Start a tool from your toolbar. The user then places its points on the chart.

```dart
controller.startDraw(trendLine);
controller.startDraw(fibRetracement);
controller.exitDraw(); // leave drawing mode
```

| Group | Tools |
| --- | --- |
| Lines | `trendLine`, `arrowLine`, `extendedTrendLine`, `trendAngle`, `rayLine`, `horizontalTrendLine`, `horizontalRayLine`, `horizontalLine`, `verticalLine`, `crossLine`, `priceLine` |
| Projection | `rectangle`, `parallelChannel`, `parallelogram` |
| Fibonacci | `fibRetracement`, `fibFans`, `fibExpansion` |
| Patterns | `tripleWaves`, `pentaWaves` |

## Editing the selected drawing

Tapping a finished drawing selects it. These calls act on the selected drawing:

```dart
controller.changeDrawLineStyle(color: const Color(0xFFFF9800), strokeWidth: 2);
controller.setDrawLockState(true);
controller.removeDrawObject();
```

Other controls: `removeAllDrawObjects()`, `setDrawVisible(bool)`, `setDrawMagnetMode(MagnetMode.strong)` to snap points to the nearest open, high, low or close, and `setDrawContinuous(bool)` to keep the same tool active after each drawing. Listen to `controller.drawStateListenable` to update your toolbar.

## Persistence \{#persistence}

Drawings are stored per symbol and saved by the framework whenever one is finished, moved, restyled, locked or reordered. You do not need to call `storeFlexiKlineConfig()` for them. They are written through `setConfig` of your configuration, so they survive restarts only when that storage is persistent.

## Tool parameters

Tool-specific parameters, such as Fibonacci levels or arrow length, are set once through `DrawToolsConfig.configure()`:

```dart
DrawToolsConfig.configure(
  arrowLine: const ArrowLineDrawParam(arrowsLen: 20),
  rectangle: const RectangleDrawParam(rectangleBgOpacity: 0.2),
);
```

Line color, width and dash style belong to each drawing and are changed with `changeDrawLineStyle`.

## Custom tools

A tool is an `IDrawType` (an id and the number of points) plus a `DrawObject` that draws it and tests hits:

```dart
const markLine = FlexiDrawType('markLine', 2, groupId: 'custom');

class MarkLineDrawObject extends DrawObject {
  MarkLineDrawObject(super.overlay, super.config);

  @override
  void draw(DrawContext context, Canvas canvas, Size size) {
    // Draw the finished shape.
  }
}

controller.registerDrawObjectBuilder(markLine, MarkLineDrawObject.new);
```

`DrawObject` already provides a default hit test along the segments between points (override `hitTest` for areas such as rectangles) and a default in-progress preview (`drawing`). Override `onUpdateDrawPoint` to correct points while the user drags them, for example to keep two points at the same price.

## API reference

- [flexi_kline_draw_tools API](https://pub.dev/documentation/flexi_kline_draw_tools/latest/)
- [DrawObject](https://pub.dev/documentation/flexi_kline/latest/flexi_kline/DrawObject-class.html)
- [DrawConfig](https://pub.dev/documentation/flexi_kline/latest/flexi_kline/DrawConfig-class.html)
