import { useState } from "react";
import { useTodos } from "../../contexts/todos/useTodos";

const TodoWrite = ({ onEndEdit }) => {
  //js
  const { addTodo } = useTodos();
  const [title, setTitle] = useState("");

  const handleKeyDown = e => {
    if (e.key === "Enter") {
      handleSave();
      onEndEdit();
    }
  };

  const handleSave = () => {
    if (title.trim()) {
      // console.log("추가하기");
      const newTodo = {
        id: Date.now().toString(),
        title: title,
        completed: false,
      };
      addTodo(newTodo);
      setTitle("");
      onEndEdit();
    }
  };

  //jsx
  return (
    <div>
      <input
        type="text"
        value={title}
        onChange={e => setTitle(e.target.value)}
        onKeyDown={handleKeyDown}
      />
      <button onClick={handleSave}>등록</button>
    </div>
  );
};

export default TodoWrite;
