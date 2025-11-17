'use client';

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import { CATEGORIES } from '@/lib/categories';
import { ShoppingCart, Trash2 } from 'lucide-react';
import type { GroceryItem } from './listify-app';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

type GroceryListProps = {
  items: GroceryItem[];
  onDeleteItem: (id: string) => void;
};

export function GroceryList({ items, onDeleteItem }: GroceryListProps) {
  if (items.length === 0) {
    return (
      <Card className="text-center py-16 shadow-lg rounded-xl bg-card/80">
        <CardContent className="flex flex-col items-center justify-center">
            <ShoppingCart className="h-12 w-12 text-muted-foreground mb-4" />
            <h3 className="text-xl font-semibold text-muted-foreground font-headline">Your list is empty!</h3>
            <p className="text-muted-foreground mt-2">Add some items above to get started.</p>
        </CardContent>
      </Card>
    );
  }
  
  const groupedItems = items.reduce((acc, item) => {
    (acc[item.category] = acc[item.category] || []).push(item);
    return acc;
  }, {} as Record<string, GroceryItem[]>);

  const defaultOpenCategories = Object.keys(groupedItems);

  return (
    <Card className="shadow-lg rounded-xl">
      <CardHeader>
        <CardTitle className="font-headline text-2xl">Your List</CardTitle>
      </CardHeader>
      <CardContent>
        <Accordion type="multiple" defaultValue={defaultOpenCategories} className="w-full">
          {CATEGORIES.filter(cat => groupedItems[cat.value]?.length > 0).map((category) => (
            <AccordionItem value={category.value} key={category.value}>
              <AccordionTrigger className="text-lg font-semibold hover:no-underline data-[state=open]:border-b">
                <div className="flex items-center gap-3">
                    <category.icon className="h-6 w-6 text-primary" />
                    {category.name}
                </div>
              </AccordionTrigger>
              <AccordionContent className="pt-1">
                <ul className="space-y-2 pt-2">
                  {groupedItems[category.value].map((item) => (
                    <li
                      key={item.id}
                      className="flex items-center justify-between p-3 rounded-md bg-background hover:bg-accent/50 transition-colors"
                    >
                      <span className="text-foreground">{item.name}</span>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => onDeleteItem(item.id)}
                        className="text-muted-foreground hover:text-destructive h-8 w-8"
                        aria-label={`Delete ${item.name}`}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </li>
                  ))}
                </ul>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </CardContent>
    </Card>
  );
}
