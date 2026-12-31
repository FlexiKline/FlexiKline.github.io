---
sidebar_position: 5
title: 绘图工具
---

# 绘图工具

绘图是用户放在图上的图形，例如趋势线和斐波那契回调。`flexi_kline` 提供绘图框架，[flexi_kline_draw_tools](https://pub.dev/packages/flexi_kline_draw_tools) 提供 19 个现成工具。

## 接入

```bash
flutter pub add flexi_kline_draw_tools
```

绘图需要两个条件：工具已注册，且 `DrawConfig.enable` 为 `true`。两者都可以写在配置里：

```dart
class AppKlineConfiguration with FlexiKlineConfigurationMixin, DrawObjectBuildersConfigMixin {
  @override
  DrawConfig genDrawConfig([DrawConfig? draw]) {
    return super.genDrawConfig(draw).copyWith(enable: true);
  }

  // theme、getConfig、setConfig 同快速开始
}
```

`DrawObjectBuildersConfigMixin` 提供全部内置工具。也可以用 `registerAllDrawObjectBuilder(controller)` 注册到某个控制器上。

## 绘制

从工具栏启动某个工具，用户随后在图上放置它的各个点。

```dart
controller.startDraw(trendLine);
controller.startDraw(fibRetracement);
controller.exitDraw(); // 退出绘图模式
```

| 分组 | 工具 |
| --- | --- |
| 线 | `trendLine`、`arrowLine`、`extendedTrendLine`、`trendAngle`、`rayLine`、`horizontalTrendLine`、`horizontalRayLine`、`horizontalLine`、`verticalLine`、`crossLine`、`priceLine` |
| 投影 | `rectangle`、`parallelChannel`、`parallelogram` |
| 斐波那契 | `fibRetracement`、`fibFans`、`fibExpansion` |
| 形态 | `tripleWaves`、`pentaWaves` |

## 编辑选中的绘图

点击已完成的绘图会选中它。下面的调用作用于选中的绘图：

```dart
controller.changeDrawLineStyle(color: const Color(0xFFFF9800), strokeWidth: 2);
controller.setDrawLockState(true);
controller.removeDrawObject();
```

其他控制：`removeAllDrawObjects()`、`setDrawVisible(bool)`、`setDrawMagnetMode(MagnetMode.strong)`（把点吸附到最近的开、高、低、收价位），以及 `setDrawContinuous(bool)`（画完一个后保持同一工具）。监听 `controller.drawStateListenable` 可以同步更新工具栏。

## 保存 \{#persistence}

绘图按交易对存储，并在完成、移动、改样式、锁定或调整层级时由框架自动保存，不需要为它调用 `storeFlexiKlineConfig()`。绘图通过配置的 `setConfig` 写入，所以只有存储是持久化的，重启后才能保留。

## 工具参数

工具特有的参数（例如斐波那契档位、箭头长度）通过 `DrawToolsConfig.configure()` 统一设置：

```dart
DrawToolsConfig.configure(
  arrowLine: const ArrowLineDrawParam(arrowsLen: 20),
  rectangle: const RectangleDrawParam(rectangleBgOpacity: 0.2),
);
```

线的颜色、宽度和虚线样式属于每个绘图本身，用 `changeDrawLineStyle` 修改。

## 自定义工具

一个工具由 `IDrawType`（id 和点数）加一个负责绘制和命中判断的 `DrawObject` 组成：

```dart
const markLine = FlexiDrawType('markLine', 2, groupId: 'custom');

class MarkLineDrawObject extends DrawObject {
  MarkLineDrawObject(super.overlay, super.config);

  @override
  void draw(DrawContext context, Canvas canvas, Size size) {
    // 绘制完成后的图形。
  }
}

controller.registerDrawObjectBuilder(markLine, MarkLineDrawObject.new);
```

`DrawObject` 默认按各点之间的线段做命中判断（矩形这类区域图形请覆写 `hitTest`），并提供默认的绘制中预览（`drawing`）。覆写 `onUpdateDrawPoint` 可以在用户拖动时修正点的位置，例如让两个点保持同一价格。

## API 参考

- [flexi_kline_draw_tools API](https://pub.dev/documentation/flexi_kline_draw_tools/latest/)
- [DrawObject](https://pub.dev/documentation/flexi_kline/latest/flexi_kline/DrawObject-class.html)
- [DrawConfig](https://pub.dev/documentation/flexi_kline/latest/flexi_kline/DrawConfig-class.html)
