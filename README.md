# No Distractions for YouTube

Firefox extension that hides the YouTube home feed, Shorts, recommendations and end screens. Search, the player and comments stay.

You can pause it for 15 minutes, an hour or until tomorrow. It turns back on by itself.

## Install

Firefox Add-ons page is coming soon. Until then, load it from source (see below).

## Development

Requires Node.js. Commands run Mozilla's [web-ext](https://github.com/mozilla/web-ext) through `npx`.

```bash
npx web-ext run -s src     # open Firefox with the extension loaded
npx web-ext lint -s src    # check it the way addons.mozilla.org does
npx web-ext build -s src   # make the zip for upload
```

## Privacy

No data is collected. The extension makes no network requests and only stores its own on/off and pause state in the browser.

## License

[MIT](LICENSE)
