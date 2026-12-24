# Cresta Fund website

The site at [www.crestafund.com](https://www.crestafund.com), served by GitHub Pages from the `main` branch.
It is one plain HTML page with one stylesheet and two small scripts, for the opening picture and the light and dark switch. There is no build step.
The only outside service is YouTube, which supplies the three video pictures.

| File | What it is |
|---|---|
| `index.html` | All the text |
| `assets/site.css` | All the styling. Colors are named at the top |
| `assets/theme.js` | The light and dark switch |
| `assets/hero.js` | The moving dots in the opening picture |
| `assets/fonts/` | Mona Sans, under the SIL Open Font License |
| `assets/images/share.png` | The picture shown when the link is shared |
| `downloads/` | The programs visitors can download |
| `CNAME` | The domain. Do not remove |

## See it on your computer

    python -m http.server 8888

Then open http://localhost:8888.

## Before publishing

Look for `class="gap"` in `index.html`. Each one is a visible note marking something to fill in or remove.
The automatic check fails while any are left.

## Replace a download

1. Put the new file in `downloads/` with its version in the name, and remove the old one.
2. In `index.html`, update the link, version, size and SHA-256 (`Get-FileHash` in PowerShell).
3. Build with your own folder names left out of the program, for Rust:
   `RUSTFLAGS="--remap-path-prefix=<your cargo folder>=cargo"`.

The automatic check fails if a checksum does not match its file. It runs on pull requests
and on pushes to `main`. A direct push to `main` goes live even if the check fails, so use a pull request.
