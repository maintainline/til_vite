import { useState } from "react";
import TodoList from "./components/todos/TodoList";
import TodoWrite from "./components/todos/TodoWrite";
import { TodoProvider } from "./contexts/todos/context";

function App() {
  //js
  // 오로지 하나만 편집이 가능하도록 id 를 저장해줌
  const [editId, setEditId] = useState(null);
  // 편집을 시작했다.
  const onStartEdit = id => {
    setEditId(id);
  };
  // 편집을 종료했다.
  const onEndEdit = () => {
    setEditId(null);
  };
  //jsx
  return (
    <div>
      <h1>할 일 앱 서비스</h1>
      <TodoProvider>
        <div>
          <TodoWrite onEndEdit={onEndEdit} />
          <TodoList
            editId={editId}
            onStartEdit={onStartEdit}
            onEndEdit={onEndEdit}
          />
        </div>
      </TodoProvider>
    </div>
  );
}

export default App;
