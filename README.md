# Cinematic Media Card

A hover-driven card that transitions from poster image to muted video.

[Live Spy UI demo](https://spyui.online/components/cinematic-media-card)

![Rendered showcase — loaded poster](preview-loaded.png)

![Rendered showcase — video playback on hover](preview-hover-loaded.png)

## Install

Prerequisites: React 19, Next.js App Router (or compatible client React setup), Tailwind CSS 4, shadcn/ui configuration with standard semantic color tokens.

From your existing shadcn project, install directly from this public GitHub repository:

```bash
npx shadcn@latest add spyui-library/cinematic-media-card/cinematic-media-card
```

Alternatively, use the published registry item URL:

```bash
npx shadcn@latest add https://raw.githubusercontent.com/spyui-library/cinematic-media-card/main/r/cinematic-media-card.json
```

Or copy [the standalone source](components/ui/cinematic-media-card.tsx) into your configured components directory and install:

```bash
npm install framer-motion@15.0.4 lucide-react@1.97.0 clsx@2.1.1 tailwind-merge@3.7.3
```

## Usage

```tsx
import CinematicMediaCard from "@/components/ui/cinematic-media-card";

export default function Example() {
  return <main className="grid min-h-screen place-items-center bg-zinc-100 p-8">
    <CinematicMediaCard thumbnailSrc="/demo/cinematic-media-card/cinematic.svg" videoSrc="/demo/cinematic-media-card/neutral.mp4" title="Beyond the horizon" description="An original illustrated landscape slowly moves into view." className="w-full max-w-4xl aspect-[16/10]" />
  </main>;
}
```

Copy the included original `public/demo/` artwork and silent demo clip into your project, or substitute your own authorized image/video URLs.

## Props and behavior

thumbnailSrc, videoSrc, title, description, className. Supply your own authorized poster and muted video. A size class is necessary.

## License and attribution

MIT applies to the original source code and permitted modifications only; see LICENSE and NOTICE. Source from Spy UI owner-authorized exact free component at f1621224; neutral release adaptations only. No independent third-party authorship claim is made. Example content and neutral placeholder geometry are supplied to demonstrate the code; no third-party trademark, brand asset or media rights are granted. This is a standalone showcase, not a license for the broader Spy UI catalog.
