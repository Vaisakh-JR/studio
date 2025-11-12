import { PhotoPoetCreator } from '@/components/PhotoPoetCreator';

export default function Home() {
  return (
    <div className="container mx-auto max-w-2xl px-4 py-8">
      <div className="flex flex-col items-center text-center mb-8 animate-in fade-in slide-in-from-top-4 duration-500">
        <h1 className="text-4xl font-bold font-headline tracking-tighter sm:text-5xl md:text-6xl">
          PhotoPoet
        </h1>
        <p className="mt-2 max-w-xl text-muted-foreground md:text-xl/relaxed">
          Transform your photos into poetry. Upload an image and let AI craft a
          unique verse inspired by your visual story.
        </p>
      </div>
      <PhotoPoetCreator />
    </div>
  );
}
