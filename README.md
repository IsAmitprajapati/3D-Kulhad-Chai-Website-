# Kulhad Chai

A scroll-driven storytelling site for a kulhad (clay cup) chai brand. Scroll from the riverbank clay to the potter's wheel, through the chai being brewed, to the roadside tapri, the delivery box and the menu.

> This is a demo showcase project. The brand, prices, stats and reviews are placeholders.

![Hero](docs/screenshots/hero.png)

## Screenshots

| | |
| --- | --- |
| **Chapter 1: How a Kulhad is Born** (3D potter's wheel) | **Chapter 2: Chai, Step by Step** |
| ![Kulhad making](docs/screenshots/kulhad-making.png) | ![Chai making](docs/screenshots/chai-making.png) |
| **The Tapri** | **Reactions** |
| ![Tapri](docs/screenshots/tapri.png) | ![Reactions](docs/screenshots/reactions.png) |
| **Delivery: packed with care** | **Menu** |
| ![Delivery](docs/screenshots/delivery.png) | ![Menu](docs/screenshots/menu.png) |

**Developer intro card**

![Developer intro](docs/screenshots/developer-intro.png)

## Tech stack

- [Next.js](https://nextjs.org) 16 (App Router) with React 19
- [Three.js](https://threejs.org) for the 3D kulhad and potter's wheel scenes
- [GSAP](https://gsap.com) with ScrollTrigger for the scroll animations
- [Lenis](https://lenis.darkroom.engineering) for smooth scrolling

## Getting started

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

| Script | What it does |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` | Build for production |
| `npm run start` | Serve the production build |

## Project structure

```
app/                  Layout, page and global styles
components/           One component per section (Hero, KulhadMaking, ChaiMaking, Tapri, ...)
components/developer-intro/   Developer credit and intro card
lib/three/            Three.js scenes, profiles and textures
lib/gsap.js           GSAP setup
public/               Static assets
docs/screenshots/     README screenshots
```

## Author

Designed and developed by **Amit Prajapati**. [amitprajapati.co.in](https://amitprajapati.co.in) · [LinkedIn](https://www.linkedin.com/in/itsamitprajapati)
