# Stream Deck Clock Parts

A lightweight Elgato Stream Deck plugin that displays clock components on separate keys.

[Português (Brasil)](README.pt-BR.md)

## Actions

- **Hour:** current hour in 24-hour format.
- **Minute:** current minute.
- **Second:** current second.
- **Date:** day and month on separate lines.

Hour, minute, and second use Impact at 52 px, centered on the key. Hour is white, minute uses 75% opacity, and second uses 50% opacity. The date uses a compact style with a divider between day and month. The plugin uses the system's local time zone and has no configuration panel.

## Requirements

- Node.js 24 or newer for development.
- Stream Deck 7.1 or newer.

## Build and test

```powershell
npm ci
npm test
npm run build
npm run validate
npm run pack
```

The `pack` command creates a `.streamDeckPlugin` installer in the project directory. Open that file to install the plugin.

The plugin uses one shared timer for visible actions. It updates every second when a seconds action is visible, otherwise once per minute, and sends a new SVG image only when the displayed value changes.

## Contributing

Issues and pull requests are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md) for the development and contribution workflow.
