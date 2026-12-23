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

## Development
* `yarn dev` starts the local dev server, `yarn build` creates the production build in `dist`
* `yarn test` runs the unit tests
* The search on `/search/` runs in the browser and uses `/search.json`, which is generated at build time
* Dark mode follows the system setting (`dark:` variants)
* The contact form uses [Netlify Forms](https://docs.netlify.com/manage/forms/setup/), form detection has to be enabled for the site
