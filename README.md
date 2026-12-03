<div align="center">

# AURELLE

<p align="center">Built by <a href="https://skovalev.com">Sergey Kovalev</a></p>

**A step-by-step 3D landing page for a perfume house**

One procedural bottle carries the whole story: it opens to show the fragrance notes,
closes for a macro pass over the liquid, becomes a collection and settles for the finale.

![Next.js](https://img.shields.io/badge/Next.js_16-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React_19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Three.js](https://img.shields.io/badge/Three.js-111111?style=for-the-badge&logo=threedotjs&logoColor=white)
![React Three Fiber](https://img.shields.io/badge/React_Three_Fiber-1B1B1F?style=for-the-badge&logo=react&logoColor=C9A24B)
![GSAP](https://img.shields.io/badge/GSAP-0AE448?style=for-the-badge&logo=greensock&logoColor=111111)
![Lenis](https://img.shields.io/badge/Lenis-C9A24B?style=for-the-badge)
![Zustand](https://img.shields.io/badge/Zustand-443E38?style=for-the-badge)
![Sass](https://img.shields.io/badge/SCSS_Modules-CC6699?style=for-the-badge&logo=sass&logoColor=white)
![ESLint](https://img.shields.io/badge/ESLint-4B32C3?style=for-the-badge&logo=eslint&logoColor=white)
![Prettier](https://img.shields.io/badge/Prettier-1A2B34?style=for-the-badge&logo=prettier&logoColor=F7B93E)
![pnpm](https://img.shields.io/badge/pnpm-F69220?style=for-the-badge&logo=pnpm&logoColor=white)

<img src="docs/preview.gif" alt="Preloader, hero and the first fragrance note" width="720">

</div>

## ✨ Highlights

- 🧴 **Everything is code.** No 3D models or texture files: glass, liquid, cap and label are generated.
- 🖱️ **One gesture, one scene.** Wheel, keys and swipes move step by step with a short camera push.
- 🌊 **Living liquid.** The surface moves and each note's colour spreads from the bottom up.
- ⏳ **Custom preloader.** A line-drawn flacon fills with amber while the scene gets ready.
- 📱 **Portrait framing.** Phones and tablets get their own camera distances.
- ♿ **Fallbacks.** Reduced motion and missing WebGL keep the page readable.

## 🖼️ Screens

| Preloader | Hero |
| :---: | :---: |
| ![Preloader](docs/preloader.jpg) | ![Hero](docs/hero.jpg) |
| **Fragrance notes** | **Process** |
| ![Notes](docs/notes.jpg) | ![Process](docs/process.jpg) |
| **Collection** | **Finale** |
| ![Collection](docs/collection.jpg) | ![Finale](docs/finale.jpg) |
| **Side panel** | |
| ![Contact panel](docs/panel.jpg) | |

## 🚀 Run

```bash
pnpm install
pnpm dev
```

| Command | What it does |
| --- | --- |
| `pnpm build && pnpm start` | Production build |
| `pnpm lint` | ESLint |
| `pnpm format` | Prettier |

Set `NEXT_PUBLIC_SITE_URL` to the deployed origin so metadata, `robots.txt` and the sitemap point at it.

## 🛠️ Technical decisions

- **Procedural geometry.** The bottle is lofted from hand-written profiles with superellipse cross sections. Label and floor are drawn on a canvas, studio lighting is built from lightformers.
- **One canvas, one timeline.** A scrubbed GSAP timeline writes to a plain mutable object that the scene reads every frame, so scrolling causes no React re-renders.
- **Glass.** A reflective shell and a refracting base slab, with the liquid animated on the CPU.
- **Adaptive quality.** Weaker devices render at a pixel ratio of 1, `PerformanceMonitor` switches to that mode if the frame rate drops, and rendering stops while the scene is covered.

## 📁 Layout

```
app/          route, metadata, icon, robots, sitemap, social image
components/   scene, sections, ui
lib/          scroll choreography, step scrolling, store, content
styles/       tokens, mixins, scrollbar
docs/         images for this page
```

