import type { ToDoItem } from "../types/ToDoItem";

let idCounter = 3;

let items: ToDoItem[] = [
    { id: 1, text: "Review pull request", completed: false },
    { id: 2, text: "Write release notes", completed: true },
];

const listeners = new Set<() => void>();

const notify = () => listeners.forEach((listener) => listener());

export const ToDoItemsStore = {
    subscribe(listener: () => void) {
        listeners.add(listener);
        return () => listeners.delete(listener);
    },
    getSnapshot: (): ToDoItem[] => items,
    addItem: (text: string): number => {
        const id = idCounter++;
        items = [...items, { id, text, completed: false }];
        notify();
        return id;
    },
    removeItem: (id: number) => {
        items = items.filter((item) => item.id !== id);
        notify();
        return id;
    },
    completeItem: (id: number) => {
        items = items.map((item) => (item.id === id ? { ...item, completed: true } : item));
        notify();
        return id;
    },
    toggleItemCompletion: (id: number) => {
        items = items.map((item) => (item.id === id ? { ...item, completed: !item.completed } : item));
        notify();
        return id;
    },
};
