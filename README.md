# Backup Inspector

Compare two folders by relative path and file contents.

[Open tool](https://deepakdevlabs18.github.io/reverse-engineering-toolkit/backup-inspector/) · [All tools](https://github.com/DeepakDevLabs18/reverse-engineering-toolkit)

Choose two folders or paste original and backup JSON maps of paths to digests. Uses local SHA-256. Excludes empty folders. Up to 5,000 files and 512 MiB total.

Select **Try a sample**, inspect the report, then clear the example and try your own input. Save a JSON report locally.

## Run locally

[Download ZIP](https://github.com/DeepakDevLabs18/backup-inspector/archive/refs/heads/main.zip), extract the folder and open **index.html**. No build or account required. The linked demo is hosted in the shared toolkit.

Inputs stay in your browser. Check reports for private data before sharing.

## Development

Run `node test.mjs` with Node 22 or later. The analysis lives in tool.js and the browser controls live in app.js.

[MIT license](LICENSE)
