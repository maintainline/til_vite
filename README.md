# useState 상태

## 폴더 및 파일 구조

- /src/components 폴더 생성
- /src/components/todos 폴더 생성
- /src/components/todos/TodoWrite.jsx 파일 생성

```jsx
import { useState } from "react";

const TodoWrite = ({ handleTodoAdd }) => {
  //js
  const [title, setTitle] = useState("");

  const handleKeyDown = e => {
    if (e.key === "Enter") {
      handleSave();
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
      handleTodoAdd(newTodo);
      setTitle("");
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
```

- /src/components/todos/TodoList.jsx 파일 생성

```jsx
import { useState } from "react";
import TodoItem from "./TodoItem";

const TodoList = ({
  todos,
  handleTodoEdit,
  handleTodoDelete,
  handleTodoToggle,
  editId,
  setEditId,
}) => {
  //js
  // // 어느 id 를 편집중인지? 보관
  // const [editId, setEditId] = useState(null);
  //현재 편집을 시작했는지?
  const onEdit = id => {
    console.log("현재 편집중인 아이디:", id);
    setEditId(id);
  };
  // 현재 편집을 취소했는지?
  const onCancel = () => {
    setEditId(null);
  };
  // 현재 편집을 완료후 저장했는지?
  const onSaveEdit = (id, newTitle) => {
    handleTodoEdit(id, newTitle);
    setEditId(null);
  };
  // 누가 토글했는지?
  const onToggle = id => {
    handleTodoToggle(id);
    if (editId === id) {
      setEditId(null);
    }
  };
  // 삭제 했는지?
  const onDelete = id => {
    handleTodoDelete(id);
    if (editId === id) {
      setEditId(null);
    }
  };

  //jsx
  return (
    <div>
      <h2>할 일 목록</h2>
      <div>
        <ul>
          {todos.map(item => (
            <TodoItem
              key={item.id}
              todo={item}
              // 아래는 true 아니면 false 전달.
              isEdit={item.id === editId}
              onEdit={onEdit}
              onCancel={onCancel}
              onSaveEdit={onSaveEdit}
              onToggle={onToggle}
              onDelete={onDelete}
            />
          ))}
        </ul>
      </div>
    </div>
  );
};

export default TodoList;
```

- /src/components/todos/TodoItem.jsx 파일 생성

```jsx
import { useEffect, useState } from "react";

const TodoItem = ({
  todo,
  isEdit, //true or false
  onEdit,
  onCancel,
  onSaveEdit,
  onDelete,
  onToggle,
}) => {
  //js
  const [editTitle, setEditTitle] = useState(todo.title);

  // isEdit 이 true 면 계속 업데이트
  // isEdit 이 true 면 todo.title 을 계속 업데이트
  useEffect(() => {
    if (isEdit) {
      setEditTitle(todo.title);
    }
  }, [isEdit, todo.title]);

  const handleToggle = () => {
    // console.log(todo.id, "번의 completed 가 변경됨");
    onToggle(todo.id);
  };

  const handleEdit = () => {
    onEdit(todo.id);
  };

  const hanedlEditDelete = () => {
    // console.log(todo.id, "삭제");
    onDelete(todo.id);
  };
  const handleEditkeyDown = e => {
    if (e.key === "Enter") {
      handleEditSave();
    }
  };

  const handleEditSave = () => {
    if (editTitle.trim()) {
      // 실제로 todos 의 목록에 업데이트 진행
      // console.log(todo.id, "업데이트", editTitle, "변경 필요");
      onSaveEdit(todo.id, editTitle);
    }
  };

  const handleEditCancel = () => {
    // 취소했으니까 원본 타이틀로 복구
    setEditTitle(todo.title);
    onCancel();
  };

  // -------------------스타일
  const liStyle = {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    color: todo.completed ? "gray" : "red",
  };

  const titleStyle = {
    textDecoration: todo.completed ? "line-through" : "none",
  };
  // -------------------스타일

  //jsx
  return (
    <li style={liStyle}>
      {isEdit ? (
        <>
          <input
            type="text"
            value={editTitle}
            onChange={e => setEditTitle(e.target.value)}
            onKeyDown={handleEditkeyDown}
          />
          <button onClick={handleEditSave}>저장</button>
          <button onClick={handleEditCancel}>취소</button>
        </>
      ) : (
        <>
          <input
            type="checkbox"
            checked={todo.completed}
            onChange={handleToggle}
          />
          <span style={titleStyle}>{todo.title}</span>
          <button onClick={handleEdit}>수정</button>
          <button onClick={hanedlEditDelete}>삭제</button>
        </>
      )}
    </li>
  );
};

export default TodoItem;
```

- App.jsx

```jsx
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
```
