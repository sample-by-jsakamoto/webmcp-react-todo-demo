import { ToDoItemsStore } from "./ToDoItemsStore";

const modelContext = document.modelContext;

modelContext.registerTool({
    name: "add_todo",
    description: "Adds a new item to the todo list. Returns the new item's ID.",
    inputSchema: {
        type: "object",
        required: ["text"],
        properties: {
            text: {
                type: "string",
                description: "The text of the new todo item.",
            },
        },
    } as const,
    annotations: {
        readOnlyHint: false,
        untrustedContentHint: false,
    },
    execute: ({ text }) => ToDoItemsStore.addItem(text),
});

modelContext.registerTool({
    name: "list_todos",
    description: "Returns the full todo list as a structured summary.",
    inputSchema: {
        type: "object",
        properties: {},
        required: [],
    } as const,
    annotations: {
        readOnlyHint: true,
        untrustedContentHint: false,
    },
    execute: () => ToDoItemsStore.getSnapshot(),
});

modelContext.registerTool({
    name: "remove_todo",
    description: "Removes a todo item from the list given its ID.",
    inputSchema: {
        type: "object",
        properties: {
            id: {
                type: "number",
                description: "The ID of the todo item to remove.",
            },
        },
        required: ["id"],
    } as const,
    annotations: {
        readOnlyHint: false,
        untrustedContentHint: false,
    },
    execute: ({ id }) => ToDoItemsStore.removeItem(id),
});

modelContext.registerTool({
    name: "complete_todo",
    description: "Marks a todo item as completed given its ID.",
    inputSchema: {
        type: "object",
        properties: {
            id: {
                type: "number",
                description: "The ID of the todo item to complete.",
            },
        },
        required: ["id"],
    } as const,
    annotations: {
        readOnlyHint: false,
        untrustedContentHint: false,
    },
    execute: ({ id }) => ToDoItemsStore.completeItem(id),
});
