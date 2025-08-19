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
