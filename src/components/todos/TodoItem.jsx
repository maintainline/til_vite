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
