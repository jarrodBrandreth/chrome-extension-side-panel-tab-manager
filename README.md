# Chrome Side Panel Tab Manager

Chrome extension for managing your browser tabs and tab groups through a side panel. Mimics chromes native bookmark sidepanel.

## About

The intention of this project was to build something to familiarize myself with the chrome API and processes around building an extension.

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- [npm](https://www.npmjs.com/)

### Install dependencies

```sh
npm install
```

### Development build

```sh
npm run dev:build
```

### Production build

```sh
npm run build
```

### Load the extension in Chrome

1. Build the project (see above)
2. Open `chrome://extensions/`
3. Enable "Developer mode"
4. Click "Load unpacked" and select the `dist` folder
5. Open the side panel through clicking on the action icon
