"use client";

import { useState, useRef } from 'react';
import Image from 'next/image';
import { generatePoemFromImage } from '@/ai/flows/generate-poem-from-image';
import { improvePoem } from '@/ai/flows/improve-poem-with-ai';
import { useLocalStorage } from '@/hooks/use-local-storage';
import { useToast } from '@/hooks/use-toast';
import type { PoemCreation } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Skeleton } from '@/components/ui/skeleton';
import { Upload, Wand2, Save, Share2, Sparkles, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';

export function PhotoPoetCreator() {
  const [imageDataUrl, setImageDataUrl] = useState<string | null>(null);
  const [poem, setPoem] = useState<string>('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [isImproving, setIsImproving] = useState(false);
  const [_, setCreations] = useLocalStorage<PoemCreation[]>('poem-creations', []);
  const { toast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setImageDataUrl(e.target?.result as string);
        setPoem('');
      };
      reader.readAsDataURL(file);
    }
  };

  const handleGeneratePoem = async () => {
    if (!imageDataUrl) {
      toast({ title: 'No image selected', description: 'Please upload an image first.', variant: 'destructive' });
      return;
    }
    setIsGenerating(true);
    try {
      const result = await generatePoemFromImage({ photoDataUri: imageDataUrl });
      setPoem(result.poem);
    } catch (error) {
      console.error(error);
      toast({ title: 'Poem Generation Failed', description: 'Could not generate a poem. Please try again.', variant: 'destructive' });
    } finally {
      setIsGenerating(false);
    }
  };
  
  const handleImprovePoem = async () => {
    if (!poem) return;
    setIsImproving(true);
    try {
      const improved = await improvePoem(poem);
      setPoem(improved);
      toast({ title: 'Poem Improved!', description: 'The AI has refined your poem.' });
    } catch (error) {
      console.error(error);
      toast({ title: 'Improvement Failed', description: 'Could not improve the poem. Please try again.', variant: 'destructive' });
    } finally {
      setIsImproving(false);
    }
  };

  const handleSave = () => {
    if (!imageDataUrl || !poem) {
      toast({ title: 'Nothing to save', description: 'Please generate a poem first.', variant: 'destructive' });
      return;
    }
    const newCreation: PoemCreation = {
      id: new Date().toISOString(),
      imageDataUrl,
      poem,
      createdAt: new Date().toISOString(),
    };
    setCreations((prev) => [newCreation, ...prev]);
    toast({ title: 'Creation Saved!', description: 'Your photo-poem has been saved to the gallery.' });
  };

  const handleShare = async () => {
    if (!poem) return;
    const shareData = {
      title: 'PhotoPoet Creation',
      text: poem,
    };
    if (navigator.share && navigator.canShare(shareData)) {
      try {
        await navigator.share(shareData);
      } catch (error) {
        console.error('Sharing failed', error);
      }
    } else {
      await navigator.clipboard.writeText(poem);
      toast({ title: 'Poem Copied!', description: 'The poem has been copied to your clipboard.' });
    }
  };

  return (
    <Card className="w-full animate-in fade-in slide-in-from-bottom-4 duration-500">
      <CardContent className="p-4 md:p-6 space-y-4">
        {imageDataUrl ? (
          <div className="relative w-full aspect-video rounded-lg overflow-hidden border">
            <Image src={imageDataUrl} alt="Uploaded preview" layout="fill" objectFit="contain" />
          </div>
        ) : (
          <button
            onClick={() => fileInputRef.current?.click()}
            className="flex flex-col items-center justify-center w-full aspect-video rounded-lg border-2 border-dashed border-muted-foreground/30 bg-muted/20 hover:bg-accent hover:border-accent-foreground/30 transition-colors"
          >
            <Upload className="h-12 w-12 text-muted-foreground" />
            <span className="mt-2 text-sm font-medium text-muted-foreground">Click to upload an image</span>
          </button>
        )}
        <input type="file" ref={fileInputRef} onChange={handleFileChange} accept="image/*" className="hidden" />

        {imageDataUrl && !poem && !isGenerating && (
          <Button onClick={handleGeneratePoem} disabled={isGenerating} className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
            {isGenerating ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
            Generate Poem
          </Button>
        )}

        {(isGenerating || poem) && (
          <div className="space-y-4">
            <div className="relative">
              {isGenerating ? (
                <div className="space-y-2">
                  <Skeleton className="h-4 w-3/4" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-5/6" />
                  <Skeleton className="h-4 w-1/2" />
                </div>
              ) : (
                <Textarea
                  value={poem}
                  onChange={(e) => setPoem(e.target.value)}
                  placeholder="Your generated poem will appear here..."
                  className="w-full h-48 bg-background font-body text-base"
                />
              )}
            </div>
            
            {!isGenerating && poem && (
               <div className="flex flex-wrap gap-2 justify-center">
                <Button onClick={handleImprovePoem} disabled={isImproving} variant="outline">
                   {isImproving ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Wand2 className="mr-2 h-4 w-4" />}
                   Improve with AI
                </Button>
                <Button onClick={handleSave}>
                  <Save className="mr-2 h-4 w-4" />
                  Save
                </Button>
                <Button onClick={handleShare} variant="secondary">
                  <Share2 className="mr-2 h-4 w-4" />
                  Share
                </Button>
              </div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
