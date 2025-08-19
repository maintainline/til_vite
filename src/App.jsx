import { useEffect, useState } from "react";
import TodoList from "./components/todos/TodoList";
import TodoWrite from "./components/todos/TodoWrite";

// 더미 데이터 useEffect용(비동기)
const initialTodos = [
  { id: "1", title: "할일 1", completed: false },
  { id: "2", title: "할일 2", completed: true },
  { id: "3", title: "할일 3", completed: false },
  { id: "4", title: "할일 4", completed: true },
  { id: "5", title: "할일 5", completed: false },
];

function App() {
  //js
  //1. 할일 목록 상태관리
  const [todos, setTodos] = useState([]);

  // 편집중인 id 를 관리함
  const [editId, setEditId] = useState(null);

  const handleTodoAdd = newTodo => {
    // 현재 최신(prev) state 를 참조 업데이트
    setTodos(prev => [newTodo, ...prev]);
    // 위와 같은 코드
    const arr = [newTodo, ...todos];
    setTodos(arr);
    // 편집중인 id 비움
    setEditId(null);
  };
  const handleTodoEdit = (id, title) => {
    const arr = todos.map(item =>
      item.id === id ? { ...item, title: title } : item,
    );
    setTodos(arr);
  };
  const handleTodoDelete = id => {
    const arr = todos.filter(item => item.id !== id);
    setTodos(arr);
  };
  const handleTodoToggle = id => {
    const arr = todos.map(item =>
      item.id === id ? { ...item, completed: !item.completed } : item,
    );
    setTodos(arr);
  };

  //2. 실제로 데이터는 DB에서 또는 로컬에서 가져오므로 비동기..
  useEffect(() => {
    // 추후 비동기로 진행할 필요가 있음
    setTodos(initialTodos);
  }, []);

  //jsx
  return (
    <div>
      <h1>할 일 앱 서비스</h1>
      <div>
        <TodoWrite handleTodoAdd={handleTodoAdd} />
        <TodoList
          todos={todos}
          editId={editId}
          setEditId={setEditId}
          handleTodoEdit={handleTodoEdit}
          handleTodoDelete={handleTodoDelete}
          handleTodoToggle={handleTodoToggle}
        />
      </div>
    </div>
  );
}

export default App;
