import { RecipeDialog } from './recipe-dialog';
import type { GroceryItem } from './listify-app';

type ListifyHeaderProps = {
  items: GroceryItem[];
};

export function ListifyHeader({ items }: ListifyHeaderProps) {
  return (
    <header className="flex items-center justify-between py-4">
      <h1 className="text-5xl font-bold font-headline text-foreground">
        Listify
      </h1>
      <RecipeDialog items={items} />
    </header>
  );
}
