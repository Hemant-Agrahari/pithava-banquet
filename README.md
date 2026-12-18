# A Bouquet for Pithava ❤️

A responsive personal surprise webpage for the exported lily bouquet video.

## Files

- `index.html` — webpage structure
- `style.css` — responsive styling
- `script.js` — video loading feedback
- `lily_bouquet.mp4` — add your exported bouquet video here

## Add your video

Copy your exported video into this folder and name it exactly:

`lily_bouquet.mp4`

For example, from your Python project folder:

```bash
cp video/lily_bouquet.mp4 /path/to/bouquet-website/
```

The MP4 is not bundled in this ZIP because it was not available when this package was created.

## Run locally

From this folder:

```bash
python3 -m http.server 8000
```

Open http://localhost:8000 in your browser.

## Deploy

Upload the complete folder (including `lily_bouquet.mp4`) to Netlify Drop:
https://app.netlify.com/drop

Then share the generated Netlify URL.
