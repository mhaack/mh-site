<h1 align="center">www.markus-haack.com</h1>
<div align="center">
<p>
  
![GitHub last commit](https://img.shields.io/github/last-commit/mhaack/mh-site.svg?style=flat-square)
![license](https://img.shields.io/github/license/mhaack/mh-site.svg?style=flat-square)

</p>
</div>

## Personal Website
This repository contains the code for my personal site at [www.markus-haack.com](https://www.markus-haack.com).

## Built with
* [Eleventy](https://11ty.dev) as a static site generator, [Nunjucks](https://mozilla.github.io/nunjucks/) for templates
* Plain CSS and a few small ES modules, bundled by [esbuild](https://esbuild.github.io)
* No framework, everything important works without JavaScript

## Commands
```shell
yarn dev     # local server with live reload
yarn build   # production build into dist/
yarn test    # unit tests
```

The first build encodes every image as AVIF, WebP and JPEG and takes a minute or more. After that `dist/img` works as a cache, so do not delete it without need.

## Where things are
| What | Where |
| ---- | ----- |
| Posts | `src/posts` |
| Homepage sections, in `order` | `src/home` |
| The house on the homepage | `src/_includes/partials/house.svg`, `src/_js/house.js`, `src/_css/home.css` |
| Dots in the house: position and link | `src/_data/house.json` (`x` and `y` in percent of the drawing) |
| "On the workbench" on the homepage, hidden while `items` is empty | `src/_data/workbench.json` |
| "Start here" on the homepage | `src/_data/start.json` |
| The scroll tour "A day in our house": texts, times, places | `src/_data/tour.json` (`x`, `y` and `width` in units of the drawing), camera in `src/_js/tour.js` |
| Sun position and solar estimate | `src/_js/sun.js` |
| Styles | `src/_css`: `core.css` on every page, plus `home.css` or `post.css`, inlined into the page |

The house follows the sun over Leipzig. In December it gets snow and lights, in the second half of October a pumpkin and a spider. Scrolling flies a camera through the rooms, unless the visitor prefers reduced motion. The 404 page shows the house at night with nobody home.

## Files for machines
`/search.json` feeds the search, `/llms.txt` lists all posts, and every post is also available as markdown at `/<post>/index.md`.
