"use client";

import Image from 'next/image';
import { useLocalStorage } from '@/hooks/use-local-storage';
import type { PoemCreation } from '@/lib/types';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Trash2, ImageOff } from 'lucide-react';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"

export function GalleryView() {
  const [creations, setCreations] = useLocalStorage<PoemCreation[]>('poem-creations', []);

  const handleDelete = (id: string) => {
    setCreations(creations.filter((c) => c.id !== id));
  };
  
  const sortedCreations = [...creations].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  if (sortedCreations.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-muted-foreground/30 bg-muted/20 p-12 text-center h-[400px] animate-in fade-in duration-500">
        <ImageOff className="h-16 w-16 text-muted-foreground/50" />
        <h3 className="mt-4 text-xl font-semibold font-headline">No Saved Poems Yet</h3>
        <p className="mt-2 text-sm text-muted-foreground">
          Go back to the creation page to generate and save your first PhotoPoet.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {sortedCreations.map((creation) => (
        <Card key={creation.id} className="flex flex-col overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300">
          <CardHeader className="p-0">
             <div className="relative w-full aspect-[4/3] bg-muted">
              <Image
                src={creation.imageDataUrl}
                alt="Inspiration for poem"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
            </div>
          </CardHeader>
          <CardContent className="flex-1 p-4">
            <p className="text-sm text-foreground/80 whitespace-pre-wrap font-body">
              {creation.poem.substring(0, 150)}{creation.poem.length > 150 ? '...' : ''}
            </p>
          </CardContent>
          <CardFooter className="p-4 pt-0 flex justify-between items-center">
            <p className="text-xs text-muted-foreground">
              {new Date(creation.createdAt).toLocaleDateString()}
            </p>
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button variant="ghost" size="icon" className="text-destructive/70 hover:text-destructive hover:bg-destructive/10 h-8 w-8">
                  <Trash2 className="h-4 w-4" />
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                  <AlertDialogDescription>
                    This action cannot be undone. This will permanently delete your poem.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction onClick={() => handleDelete(creation.id)} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
                    Delete
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </CardFooter>
        </Card>
      ))}
    </div>
  );
}
