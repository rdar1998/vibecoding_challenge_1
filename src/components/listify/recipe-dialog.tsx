'use client';

import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Loader2, Sparkles } from 'lucide-react';
import { generateRecipesFromList } from '@/ai/flows/generate-recipes-from-list';
import type { GroceryItem } from './listify-app';
import { useToast } from '@/hooks/use-toast';
import { ScrollArea } from '@/components/ui/scroll-area';

type RecipeDialogProps = {
  items: GroceryItem[];
};

export function RecipeDialog({ items }: RecipeDialogProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [recipes, setRecipes] = useState<string[]>([]);
  const { toast } = useToast();

  const handleGenerateRecipes = async () => {
    if (items.length < 2) {
      toast({
        variant: 'destructive',
        title: 'Not enough ingredients',
        description: 'Add at least two items to your list to generate recipes.',
      });
      return;
    }

    setIsLoading(true);
    setRecipes([]);
    try {
      const itemNames = items.map((item) => item.name);
      const result = await generateRecipesFromList({ items: itemNames });
      if (result.recipes && result.recipes.length > 0) {
        setRecipes(result.recipes);
      } else {
        toast({
          title: 'No recipes found',
          description: "We couldn't generate any recipes from your list. Try adding more items.",
        });
      }
    } catch (error) {
      console.error(error);
      toast({
        variant: 'destructive',
        title: 'An error occurred',
        description: 'Failed to generate recipes. Please try again.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleOpen = (open: boolean) => {
    setIsOpen(open);
    if (!open) {
      setRecipes([]);
      setIsLoading(false);
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={handleOpen}>
      <DialogTrigger asChild>
        <Button>
          <Sparkles className="mr-2 h-4 w-4" />
          Generate Recipes
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="font-headline text-2xl">Recipe Ideas</DialogTitle>
          <DialogDescription>
            Based on your grocery list, here are a few recipe ideas.
          </DialogDescription>
        </DialogHeader>
        <div className="py-4 min-h-[200px] flex items-center justify-center">
          {isLoading ? (
            <div className="flex flex-col items-center justify-center gap-2 text-muted-foreground">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
              <p>Generating ideas...</p>
            </div>
          ) : recipes.length > 0 ? (
            <ScrollArea className="h-72 w-full">
              <ul className="space-y-3 pr-6">
                {recipes.map((recipe, index) => (
                  <li key={index} className="rounded-lg border bg-accent/50 p-3 text-sm font-medium">
                    {recipe}
                  </li>
                ))}
              </ul>
            </ScrollArea>
          ) : (
            <div className="text-center text-muted-foreground">
                <p>Click the button below to start generating recipes!</p>
            </div>
          )}
        </div>
        <DialogFooter>
          <Button onClick={handleGenerateRecipes} disabled={isLoading} className="w-full">
            <Sparkles className="mr-2 h-4 w-4" />
            {isLoading ? 'Generating...' : recipes.length > 0 ? 'Generate Again' : 'Generate Recipes'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
