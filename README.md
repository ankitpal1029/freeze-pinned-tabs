# Pinned Tab Locker

Chrome extension. Adds a `beforeunload` confirmation to pinned tabs.

## How it works

The service worker injects this into pinned tabs in the page's main world:

```js
window.onbeforeunload = function () {
  return "Locked";
};
```

It runs when:

- extension installs / browser starts, for existing pinned tabs
- a tab is created already pinned
- a tab becomes pinned
- a pinned tab finishes loading

Chrome only shows `beforeunload` prompts after the page has had real user interaction.

## Performance

- No polling.
- No storage.
- No always-on content script.
- One main-world injection per pinned-tab load / pin event.

## Install (dev)

1. Visit `chrome://extensions`.
2. Enable **Developer mode**.
3. Click **Load unpacked**.
4. Pick this folder.
5. Reload extension after changes.

Note: Chrome ignores custom beforeunload text and shows its own generic message.
Chrome may also suppress the prompt until the page has had user interaction.
