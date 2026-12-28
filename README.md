# Decoded Codex

## Live Site URL:  <https://www.decodedcodex.com/>

---

### Table of Contents

1. [Workflow](#workflow)

2. [Description](#description)

3. [Project Structure](#all-the-files-in-the-project)

---

#### Workflow

Run in terminal:

* `git checkout develop` (Ensure you are working on the develop branch. Do not work directly on "main" branch.)

* `npm start` (Run a local server to observe live changes to code)

After making changes to the code, run in terminal:

* `npm run build` (Rebuild the _site output folder)

* `git add .` (Add the modified files to git)

* `git commit -m "example: message"` (The message for the commit explaining the changes)

* `git push origin develop` (Push the changes to the GitHub repo branch develop)

If permissible, review and merge the pull request on GitHub to combine the develop branch and the main branch.

---

#### Description

Decoded Codex is a website for exploring the world's various religions and philosophies. I have been heavily interested in studying religion and philosophy since 2015, and frequently find people misunderstanding and misrepresenting these topics. This website is both for others - that they can learn about these subjects that shape our world and societies, and for me - to finally document my own research in writing (or code!).

Decodedcodex.com launched live officially (very bare bones) on October 1st of 2025, but I first began the development around September 21st of 2025. You can follow my commit history and everything I have done on my GitHub (linked on the bottom of every page on the site). Quite a bit of research went into what the site should look like, the tools to use, and the entire process of development. SSG (Static Site Generators) seemed to be a good choice for consistently structuring the code and writing Markdown files for ease of content updates, as this will be a text/article-heavy site. I chose to use Eleventy (11ty), as the learning curve seemed a bit easier, it runs in JavaScript (a language I am familiar with already), and still allows for a lot of control over the project.

Going through the entire process from just simply having a homepage on a local development server, to building and deploying the project live required a lot more than I had realized at first, but I learned so many things along the way. I wanted to try to follow modern development industry standards to familiarize myself with at least a somewhat professional development process.

What I used and learned in the development of Decoded Codex:

* **HTML**: Site structure

* **Markdown**: Content writing

* **CSS**: Styling and design

* **JavaScript**: Interactivity and dynamic content

* **Node.js & npm**: Runtime environment and package management

* **Eleventy (11ty)**: Static Site Generator

* **Nunjucks**: Templating for reusable layouts

* **YAML**: Managing metadata and GitHub Actions

* **GitHub Actions**: Site build and deployment

* **Git/GitHub**: Version control and project hosting

* **Industry Standards**: Organized file structure, commits, workflows, maintaining multiple branches, pull requests, issues, and testing

---

#### All the files in the project

**_includes**

This is a folder for Nunjucks (.njk) templates used throughout the site. Inside is "base.njk" which contains:

* The boilerplate HTML needed on each page.

  * This is essential HTML code needed for device web browsers to render the page.

* The "header", which has the navigation bar at the top of every page

  * The header holds the nav bar, displayed on every page of the site for easy access to the home page, the about page, and the contact page.

* The "main" section, which holds the individual content of each page, varying depending on which page is being loaded

  * This is a technical placeholder. The pages load their own unique content from their individual files.

  * It conditionally includes `data-pagefind-body` (omitted on `index.md` or when `search: false` is set) so Pagefind only indexes main article content and skips the header, footer, and excluded pages.

* The "footer", which displays the copyright, project name, and a link to the GitHub repository

  * The footer is shown on every page of the site, always showing the project name, copyright, and a link to the GitHub repository (with `rel="noopener noreferrer"`).

* JavaScript conditionals intended to reduce page load times and unnecessary overhead on other pages

  * `if loadSearch` checks whether the current page needs the Pagefind search bar stylesheet and scripts. It is currently only enabled on the home page (`index.md`), avoiding unnecessary overhead on pages that do not display search.

  * `if loadTopics` checks whether the current page needs `js/topics.js` for the topic filter buttons (`All`, `Philosophy`, `Religion`). The topic cards themselves are rendered statically by Eleventy at build time; this script only powers filtering on the home page.

* Metadata tags in `<head>` include the page title, explicit per-page `<meta name="description">`, and an absolute `<link rel="canonical">` URL pointing to `https://www.decodedcodex.com`.

---

> [!IMPORTANT]
> **_site (-- DO NOT DIRECTLY MODIFY --)**

This is the "output" folder for the SSG (Static Site Generator). It holds the final build of the site, and should NEVER be directly modified. This entire folder and subfolders/files within are automatically generated with `npm run build`. This folder, all subfolders/files within should NEVER be directly modified. All files and folders inside of `_site` are linked to corresponding files in the project as their source. The `_site` folder contains the following:

* about

  * this is the final build of the about page in HTML. Its source is the "about.md" file.

* contact

  * this is the final build of the contact page in HTML. Its source is the "contact.md" file.

* index.html

  * This is the final build of the home page in HTML. Its source is `pages/index.md`.

* css

  * This is the final build of the CSS (styling). Its source is `css/style.css`.

* images

  * This contains all image files copied into the final build. Its source is the top-level `images` folder (not inside `_site`).

* js

  * `search.js` is the copied JavaScript for the Pagefind search bar UI.

  * `topics.js` is the copied JavaScript used for filtering the topic cards on the home page.

* pagefind

  * This folder is generated by the Pagefind CLI after the Eleventy build. It contains the static search index, WASM files for client-side searching, and the Pagefind UI library.

* topics

  * this is the final build of all the current individual topic pages.

---

**.github / workflows (deploy.yml)**

This is the workflow used for building and deploying the site through GitHub Actions. It triggers on pushes to the `main` branch, runs `npm install` and `npm run build` to generate a fresh `_site` output folder, and then deploys that artifact to GitHub Pages. Because the `deploy` job depends on `build` (`needs: build`), a failed build should stop before deploying and leave the previously published site live.

---

**css (style.css)**

This is the Cascading Style Sheet for the entire site. It contains all the styling code used throughout every page of the site. Use caution when modifying, as changes are site-wide and can easily break the user-friendly display and responsive design even with very small changes.

style.css has been modified numerous times to ensure a friendly user interface and layout for most, if not all, devices. Spacing is used between all elements for clarity and an uncluttered feel, and a common dark and gold theme style is used on all pages. (Note: I am not fond of "light mode" or bright displays. An option to toggle to a light mode may be considered, but I will likely have "dark mode" as the default. Please avoid large bright or white areas when modifying CSS, unless within a designated light mode display toggle.)

`main` uses `width: 100%`, `max-width: 120ch`, and `box-sizing: border-box` so content stays centered without stretching excessively long across wider displays or shrinking below the width needed for the 3-column desktop topic grid. Line-height is set to `1.75` on `p` and `main li` as the default is too cramped. System default fonts (`serif`, and `sans-serif` for body text/lists) are used directly with no external font imports currently.

The `#search` container reserves the exact height of the Pagefind search bar (`calc(64px * var(--pagefind-ui-scale, 0.8))`) and uses `#search:empty` to display a matching placeholder bar until Pagefind mounts, preventing the page from jumping on slower connections.

> [!IMPORTANT]
> **Image Rendering and CSS**

All site images have been historically sensitive to CSS changes, with past edge cases where certain images were stretched, cropped unevenly, or collapsed the grid layout. Images now use explicit HTML `width`/`height` attributes, CSS `aspect-ratio`, `object-fit: cover`, and subtle placeholder backgrounds, and `main` sets `width: 100%` so the grid stays 3 columns on desktop/larger tablets and 2 columns on mobile. Even so, test image-related CSS changes carefully on both desktop and mobile before pushing any changes that may effect images or topic card display.

---

**images**

This folder contains all images used throughout the site, and is the source folder for adding or removing any images. `Home` contains the main site image (`DecodedCodex.webp`, an open book written in an unknown language). `topics` contains the images for all topic/subject pages. Changes to images are welcome, but need strict approval to maintain proper representation of the corresponding subject. Consider the imagery used particularly in religions, whereby it may be offensive in some cases to the practitioners.

Images are optimized as WebP files capped at 800px on the longest side. Topic pages render their image using the `image:` front-matter field and `{{ image }}` inside an `<img>` tag with class `topic-page-image` and explicit `width`/`height`, `fetchpriority="high"`, and `decoding="async"`. On the home page, the first 3 cards load eagerly (with `fetchpriority="high"` on the first) and the rest load lazily.

---

**js (JavaScript)**

This folder contains the JavaScript (JS) for the project.

* **search.js** is the script for the Pagefind search system.

  * Pagefind is a static search tool that indexes the built HTML in `_site` (specifically elements marked `data-pagefind-body`), generating the search index, WebAssembly files, and pre-built UI components used by `search.js`.

* `pages/index.md` contains the empty `<div id="search"></div>` container where Pagefind mounts its UI.

* Customizations in `search.js`:

  * **Full-card clickable results:** By default, only the title text in a Pagefind result is a link, leaving the thumbnail and excerpt unclickable. A guarded `click` listener on `#search` lets users click anywhere inside a result box to navigate, while preserving native browser behavior for right-click, middle-click, modifier-keys (`Ctrl`/`Cmd`/`Shift`/`Alt`), nested sub-result links, and text selection.

  * **Excluding pages (`search: false`):** Indexing is enabled by default for all pages except `pages/index.md`. Setting `search: false` in a page's front matter omits `data-pagefind-body` from `<main>` in `base.njk`, keeping that page out of search results (useful for hiding draft or out-of-place pages).

  * **Form accessibility & DevTools compliance:** Assigns `id`/`name` and `autocomplete="off"` to both the Pagefind-generated `<form>` and `<input>` elements, resolving browser DevTools warnings without showing browser form-history popups.

  * **Auto-scroll on focus/input:** Smoothly scrolls the search bar to the top of the viewport after a short delay when focused or typed into (accounting for mobile on-screen keyboard animations).

  * **Safe initialization:** Checks `document.readyState` so `initSearch` runs immediately if the DOM is already parsed, or waits for `DOMContentLoaded`.

* **topics.js** is the script for filtering the topic cards on the home page.

  * Each topic page carries `tags` in its front matter, which `index.md` outputs as a space-separated `data-tags` attribute on each card. Clicking a filter button (`All`, `Philosophy`, `Religion`) shows or hides cards matching that tag.

  * Checks `document.readyState` before running `initTopics` so the filter buttons and topic cards are guaranteed to exist before event listeners are attached.

---

**node_modules**

This folder contains all the third-party libraries and dependencies required by the project (such as Eleventy and Pagefind). It is automatically generated by running `npm install` based on the definitions in `package.json`. This folder is excluded from version control via `.gitignore` to keep the repository size manageable; it can be reconstructed at any time.

---

**pages**

This folder holds all the "pages" of the site, all of which are markdown files. At the top level, it holds "about.md", "contact.md" and "index.md".

* `about.md` is the About page for the site. It has the main site image (the open book picture) and a short summary of what Decoded Codex is, the author, and what to expect from the site.

* `contact.md` is the Contact page for the site. It has the main site image (the open book picture) and a functional contact form, with the script that runs the form at the bottom of the page.

  * The contact form utilizes Formspree, a third-party form management service. Submissions are sent to Formspree, which emails me the message without exposing my email address publicly on the site. The free tier allows for 50 form submissions per month. Both the email and message fields are required, reducing spam and validating email format.

  * By default, submitting the form redirects to a Formspree confirmation page, and navigating back leaves the form filled in. The inline script prevents that redirect, displays status text directly on the page, disables the submit button while sending, and resets the form on success.

* `index.md` is the primary home page for the entire site.

  * `eleventyExcludeFromCollections: true` prevents this page from being included in Eleventy's topic collections.

  * `loadSearch: true` loads Pagefind's CSS/JS and `js/search.js`.

  * `loadTopics: true` loads `js/topics.js` for the topic filter buttons.

  * The `<div id="search"></div>` container holds the Pagefind search bar UI.

  * The `<div id="filter-buttons">` container holds the topic filter buttons (`All`, `Philosophy`, `Religion`).

  * The `<div id="topic-grid">` container renders all topic cards from `collections.topics` at build time (sorted alphabetically in `.eleventy.js`).

**topics**

This folder contains all individual topic pages as Markdown files, using hyphens for multi-word filenames (e.g., `Friedrich-Nietzsche.md`, `Immanuel-Kant.md`, `Rene-Descartes.md`). Each page sets its own explicit `description:` in front matter. These pages are still in early stages, and the research required is extensive. Maintaining accuracy is crucial for each subject, and also exceptionally difficult. Even I unfortunately make comprimises and outright mistakes, otherwise nothing would ever get done or be finalized by me. This is the part of Decoded Codex that will take the most time, possibly my entire lifetime (and beyond?) if the project lives that long.

---

> [!IMPORTANT]
> **.eleventy.js Configuration**

This is the primary configuration file for Eleventy (11ty), the Static Site Generator (SSG) used for this project.

* `addCollection("topics")` collects all Markdown files in `pages/topics/`, filters out any with `published: false` or `eleventyExcludeFromCollections: true`, and sorts them alphabetically by `title`. This dynamically feeds all topic pages into the home page grid in `pages/index.md`.

* `addPassthroughCopy` copies static assets (`css`, `images`, and `js`) directly into `_site`. Any new static folder added later will also need to be registered here.

* `setWatchThrottleWaitTime(100)` briefly waits (100ms) after file changes during local development to avoid unnecessary overlapping rebuilds when saving files.

* The returned config sets `input: "pages"`, `output: "_site"`, and `includes: "../_includes"` (where Nunjucks layouts live).

---

**.gitignore**

Everything listed in this file is ignored by Git. Both `node_modules` and `_site` are ignored because `node_modules` is reconstructed from `package.json` / `package-lock.json` via `npm install`, and `_site` is automatically regenerated during GitHub Actions builds via `npm run build`.

---

**CNAME**

Contains the custom domain name (`www.decodedcodex.com`) so GitHub Pages knows which domain to serve the site on. The actual DNS CNAME record itself is configured at the domain registrar, currently PorkBun.

---

**package-lock.json**

Records the exact resolved npm dependency tree so different devices and CI builds install consistent package versions.

---

**package.json**

Defines project metadata, dependencies (`@11ty/eleventy`, `pagefind`, `rimraf`), and terminal scripts (`start`, `build`, `clean`).
