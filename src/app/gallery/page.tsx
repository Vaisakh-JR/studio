import { GalleryView } from '@/components/GalleryView';

export default function GalleryPage() {
  return (
    <div className="container mx-auto max-w-6xl px-4 py-8">
      <div className="space-y-2 mb-8 animate-in fade-in slide-in-from-top-4 duration-500">
        <h1 className="text-3xl font-bold font-headline tracking-tighter sm:text-4xl md:text-5xl">Your Creations</h1>
        <p className="text-muted-foreground md:text-xl/relaxed">A gallery of your AI-generated poems and their visual inspirations.</p>
      </div>
      <GalleryView />
    </div>
  );
}
