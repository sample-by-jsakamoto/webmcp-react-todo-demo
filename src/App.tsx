import "./App.css";
import { useSyncExternalStore } from "react";
import { ToDoItemsStore } from "./services/ToDoItemsStore";
import "./services/ToDoMcpTools";

function App() {
  const items = useSyncExternalStore(ToDoItemsStore.subscribe, ToDoItemsStore.getSnapshot);

  return (
    <>
      <h1>ToDo List</h1>
      <main>
        <ul>
          {items.map((item) => (
            <li key={item.id} className={item.completed ? "completed" : ""}>
              <input type="checkbox" checked={item.completed} onChange={() => ToDoItemsStore.toggleItemCompletion(item.id)} />
              <span className="text">{item.text}</span>
              <button onClick={() => ToDoItemsStore.removeItem(item.id)}>
                <span className="material-symbols-outlined">delete</span>
              </button>
            </li>
          ))}
        </ul>
        <input
          type="text"
          placeholder="New task"
          onKeyDown={(e) => {
            if (e.key === "Enter" && e.currentTarget.value.trim() !== "") {
              ToDoItemsStore.addItem(e.currentTarget.value.trim());
              e.currentTarget.value = "";
            }
          }}
        />
      </main>
    </>
  );
}

export default App;
