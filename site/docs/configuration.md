---
sidebar_position: 6
title: Configuration
---

# Configuration

Styles and behavior live in one `FlexiKlineConfig` object. Colors live in a separate theme object, so the same configuration works in light and dark mode.

## FlexiKlineConfig

| Field | Type | Covers |
| --- | --- | --- |
| `setting` | `SettingConfig` | Candle width and spacing, blank space, Y-axis ticks and zoom, latest-price countdown, automatic history loading |
| `grid` | `GridConfig` | Grid borders and dragging pane heights |
| `cross` | `CrossConfig` | Crosshair lines, tick labels and tooltip |
| `draw` | `DrawConfig` | Drawing switch, lines, points and magnet distance |
| `gesture` | `GestureConfig` | Long press, fling, zoom, keyboard shortcuts and gesture thresholds |
| `mainIndicator` | `MainPaintObjectIndicator` | Main pane size, padding and the active main indicators |
| `sub` | `Set<IIndicatorKey>` | The active sub indicators |

The whole object serializes to JSON. The default value of every field is listed in [default_flexi_kline_configuration.json](https://github.com/FlexiKline/FlexiKline/blob/main/packages/flexi_kline/doc/default_flexi_kline_configuration.json).

## Changing the defaults

`FlexiKlineConfigurationMixin` builds the configuration on first launch, and repairs it when a saved one cannot be read. Override the `gen*` method of the part you want to change:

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

  // theme, getConfig and setConfig as in Getting started
}
```

The argument is the saved value, or `null` on first launch. Return it unchanged when you want user changes to win, as above.

## Theme \{#theme}

`IFlexiKlineTheme` supplies the colors at paint time: up and down colors, backgrounds, line colors and text colors. Implement it once per theme and return the current one from `IConfiguration.theme`:

```dart
class AppKlineConfiguration with FlexiKlineConfigurationMixin {
  AppKlineConfiguration(this.isDark);

  bool isDark;

  @override
  IFlexiKlineTheme get theme => isDark ? const DarkKlineTheme() : const LightKlineTheme();

  // getConfig and setConfig as in Getting started
}

// After the app theme changes:
configuration.isDark = true;
controller.onThemeChanged();
```

`DarkKlineTheme` and `LightKlineTheme` are your own classes that implement `IFlexiKlineTheme`. `onThemeChanged()` makes the chart rebuild its color-dependent resources.

## Saving and syncing \{#saving-and-syncing}

The framework never decides when to save `FlexiKlineConfig`. Two controller methods cover the two needs:

| Method | Does |
| --- | --- |
| `storeFlexiKlineConfig()` | Passes the current configuration to `IConfiguration.saveFlexiKlineConfig`, which writes it through `setConfig`. Call it when the user saves settings or before the page is closed |
| `syncFlexiKlineConfig()` | Reloads this controller's runtime state from `IConfiguration.getFlexiKlineConfig()`. Use it to bring another chart, such as a landscape page, up to date |

```dart
@override
void dispose() {
  controller.storeFlexiKlineConfig();
  controller.dispose();
  super.dispose();
}
```

`dispose()` and `onThemeChanged()` do not save anything. When several controllers share one configuration, let only one of them save it.

`getFlexiKlineConfig()` from the mixin returns a new instance read from storage on each call. If you override it to return one cached instance, every controller that uses the configuration sees changes at once, and `syncFlexiKlineConfig()` does not need storage at all.

Drawings are not part of `FlexiKlineConfig`. The framework saves them on its own; see [Drawing tools](./draw-tools.md#persistence).

## API reference

- [FlexiKlineConfig](https://pub.dev/documentation/flexi_kline/latest/flexi_kline/FlexiKlineConfig-class.html)
- [FlexiKlineConfigurationMixin](https://pub.dev/documentation/flexi_kline/latest/flexi_kline/FlexiKlineConfigurationMixin-mixin.html)
- [IFlexiKlineTheme](https://pub.dev/documentation/flexi_kline/latest/flexi_kline/IFlexiKlineTheme-class.html)
