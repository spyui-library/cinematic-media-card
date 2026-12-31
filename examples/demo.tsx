import CinematicMediaCard from "@/components/ui/cinematic-media-card";

export default function Example() {
  return <main className="grid min-h-screen place-items-center bg-zinc-100 p-8">
    <CinematicMediaCard thumbnailSrc="/demo/cinematic-media-card/cinematic.svg" videoSrc="/demo/cinematic-media-card/neutral.mp4" title="Beyond the horizon" description="An original illustrated landscape slowly moves into view." className="w-full max-w-4xl aspect-[16/10]" />
  </main>;
}
