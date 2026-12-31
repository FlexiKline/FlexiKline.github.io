---
sidebar_position: 6
title: 样式与配置
---

# 样式与配置

样式和行为集中在一个 `FlexiKlineConfig` 对象中。颜色放在单独的主题对象里，所以同一份配置可以用于亮色和暗色模式。

## FlexiKlineConfig

| 字段 | 类型 | 内容 |
| --- | --- | --- |
| `setting` | `SettingConfig` | 蜡烛宽度与间距、留白、Y 轴刻度与缩放、最新价倒计时、自动加载历史 |
| `grid` | `GridConfig` | 网格边框、拖动调整区域高度 |
| `cross` | `CrossConfig` | 十字线、刻度标签和 tooltip |
| `draw` | `DrawConfig` | 绘图开关、线、点和磁吸距离 |
| `gesture` | `GestureConfig` | 长按、惯性、缩放、键盘快捷键和手势阈值 |
| `mainIndicator` | `MainPaintObjectIndicator` | 主区尺寸、内边距和激活的主区指标 |
| `sub` | `Set<IIndicatorKey>` | 激活的副区指标 |

整个对象可以序列化为 JSON。每个字段的默认值见 [default_flexi_kline_configuration.json](https://github.com/FlexiKline/FlexiKline/blob/main/packages/flexi_kline/doc/default_flexi_kline_configuration.json)。

## 修改默认值

`FlexiKlineConfigurationMixin` 在首次启动时生成配置，已保存的配置无法读取时也用它兜底。要改哪一部分，就覆写对应的 `gen*` 方法：

```dart
class AppKlineConfiguration with FlexiKlineConfigurationMixin {
  @override
  SettingConfig genSettingConfig([SettingConfig? setting]) {
    return setting ?? const SettingConfig(candleWidth: 8);
  }

  @override
  CrossConfig genCrossConfig([CrossConfig? cross]) {
    return cross ?? const CrossConfig(moveByCandleInBlank: true);
  }

  // theme、getConfig、setConfig 同快速开始
}
```

参数是已保存的值，首次启动时为 `null`。像上面这样原样返回已保存的值，用户的修改就会优先。

## 主题 \{#theme}

`IFlexiKlineTheme` 在绘制时提供颜色：涨跌色、背景色、线色和文本色。每套主题实现一次，并从 `IConfiguration.theme` 返回当前主题：

```dart
class AppKlineConfiguration with FlexiKlineConfigurationMixin {
  AppKlineConfiguration(this.isDark);

  bool isDark;

  @override
  IFlexiKlineTheme get theme => isDark ? const DarkKlineTheme() : const LightKlineTheme();

  // getConfig、setConfig 同快速开始
}

// 应用主题变化后：
configuration.isDark = true;
controller.onThemeChanged();
```

`DarkKlineTheme` 和 `LightKlineTheme` 是你自己实现 `IFlexiKlineTheme` 的类。`onThemeChanged()` 让图表重建依赖颜色的绘制资源。

## 保存与同步 \{#saving-and-syncing}

框架从不决定何时保存 `FlexiKlineConfig`。控制器的两个方法分别对应两种需求：

| 方法 | 作用 |
| --- | --- |
| `storeFlexiKlineConfig()` | 把当前配置交给 `IConfiguration.saveFlexiKlineConfig`，后者通过 `setConfig` 写入。在用户保存设置或页面关闭前调用 |
| `syncFlexiKlineConfig()` | 从 `IConfiguration.getFlexiKlineConfig()` 重新载入本控制器的运行时状态。用于让另一张图（例如横屏页）跟上最新配置 |

```dart
@override
void dispose() {
  controller.storeFlexiKlineConfig();
  controller.dispose();
  super.dispose();
}
```

`dispose()` 和 `onThemeChanged()` 都不会保存。多个控制器共用一份配置时，只让其中一个负责保存。

mixin 提供的 `getFlexiKlineConfig()` 每次调用都从存储读取并返回新实例。如果覆写为返回同一个缓存实例，使用这份配置的所有控制器会立即看到修改，`syncFlexiKlineConfig()` 也完全不需要经过存储。

绘图不属于 `FlexiKlineConfig`，由框架自行保存，见 [绘图工具](./draw-tools.md#persistence)。

## API 参考

- [FlexiKlineConfig](https://pub.dev/documentation/flexi_kline/latest/flexi_kline/FlexiKlineConfig-class.html)
- [FlexiKlineConfigurationMixin](https://pub.dev/documentation/flexi_kline/latest/flexi_kline/FlexiKlineConfigurationMixin-mixin.html)
- [IFlexiKlineTheme](https://pub.dev/documentation/flexi_kline/latest/flexi_kline/IFlexiKlineTheme-class.html)
