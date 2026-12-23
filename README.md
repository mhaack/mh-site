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
* [Eleventy](https://11ty.dev) as a static site generator
* [WebC](https://github.com/11ty/webc) Single File Web Components
* [is-land](https://github.com/11ty/is-land)
* Default templating is [Nunjucks](https://mozilla.github.io/nunjucks/)
* TailwindCSS with PostCSS
* HTML minified in production
* CSS minified in production
* Minimal JS


## The house
The homepage shows a virtual home, lit by the real position of the sun over Leipzig. Devices in the house link to the posts about them.
* `src/_data/house.json`: rooms and hotspots. Position is in percent of the drawing, titles come from the posts. An unknown `url` fails the build.
* `src/_includes/house/`: the SVG scene, the sun and moon maths and the light switches
* The 404 page uses the same house with the lights off

## Good to know
* `yarn build` runs PostCSS first, because the stylesheet is inlined into each page
* `/search.json` is the index for the search dialog (press `/` or `Ctrl`/`Cmd` + `K`)
* Each post is also available as Markdown at `/<post>/index.md`
* The dark theme swaps the colour palette in `src/_css/site.css`; use `bg-surface` instead of `bg-white` for cards
* The contact form uses Netlify Forms; form detection has to be enabled in the Netlify project
