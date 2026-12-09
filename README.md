# Lisan al-Gaib Games

A swamp storybook front page for two browser games. Click a cover to step inside.

**Live:** https://lisan-al-gaib-games.vercel.app

| Game | Link |
| --- | --- |
| The Weather Inside | https://the-weather-inside.vercel.app |
| Telepathy Love Robots | https://telepathy-love-robots.vercel.app |

A donkey and an ogre princess host the page, and the ogre in the middle tells one of 100 jokes at random on every refresh.

## Run locally

It is a single `index.html` with no build step. Open it in a browser, or serve the folder:

```bash
python3 -m http.server 8000
```

## Adding a game

Copy one of the `<a class="game">` blocks in `index.html`, change the link, title and text, and draw a new cover inside its `<svg>`.

Fan-made. Not affiliated with any film studio.
