'use client';

import { useState } from 'react';
import { AddItemForm } from '@/components/listify/add-item-form';
import { GroceryList } from '@/components/listify/grocery-list';
import { ListifyHeader } from '@/components/listify/listify-header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export type GroceryItem = {
  id: string;
  name: string;
  category: string;
};

export function ListifyApp() {
  const [items, setItems] = useState<GroceryItem[]>([
    { id: '1', name: 'Apples', category: 'fruits' },
    { id: '2', name: 'Milk', category: 'dairy_eggs' },
    { id: '3', name: 'Sourdough Bread', category: 'bakery' },
    { id: '4', name: 'Chicken Breast', category: 'meat_fish' },
  ]);

  const handleAddItem = (name: string, category: string) => {
    const newItem: GroceryItem = {
      id: crypto.randomUUID(),
      name,
      category,
    };
    setItems((prevItems) => [newItem, ...prevItems]);
  };

  const handleDeleteItem = (id: string) => {
    setItems((prevItems) => prevItems.filter((item) => item.id !== id));
  };

  return (
    <main className="min-h-screen w-full bg-background font-body text-foreground">
        <div className="container mx-auto max-w-3xl p-4 sm:p-6 lg:p-8">
            <div className="flex flex-col gap-8">
                <ListifyHeader items={items} />

                <Card className="shadow-lg rounded-xl">
                    <CardHeader>
                        <CardTitle className="font-headline text-2xl">Add an Item</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <AddItemForm onAddItem={handleAddItem} />
                    </CardContent>
                </Card>

                <GroceryList items={items} onDeleteItem={handleDeleteItem} />
            </div>
        </div>
    </main>
  );
}
