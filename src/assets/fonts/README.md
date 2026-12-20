# Fonts

The site uses ONE font, set in `src/index.css` as `--font-main`:

    'Sackers Gothic', 'Engravers Gothic', 'Montserrat', sans-serif

Montserrat (free, installed from npm) is the stand-in, because Sackers Gothic
and Engravers Gothic (the fonts of the Succession titles) are paid fonts.

## If you buy the licensed fonts

1. Convert them to `.woff2` if they are not already.
2. Put the files in this folder. The file name must START with:
   - `SackersGothic`   (for example `SackersGothic-Heavy.woff2`)
   - `EngraversGothic` (for example `EngraversGothic-Bold.woff2`)
   Words like Light, Medium, Bold or Heavy in the name set the weight.
3. Refresh the page. The new font replaces Montserrat everywhere. No other change is needed.

Do not commit a font file unless your licence allows it to be published on a website.
