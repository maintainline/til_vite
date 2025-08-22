import { useParams } from "react-router-dom";
import TodoEdit from "../components/todos/TodoEdit";
import { useTodos } from "../contexts/todos/useTodos";
import { useEffect, useState } from "react";

function TodoEditPage() {
  //js
  const { id } = useParams();
  const [todo, setTodo] = useState(null);

  // 2. 아이디를 전달해서 해당하는 요소만 찾기
  // - action 을 하나 더 만들기.
  const { findTodo } = useTodos();
  useEffect(() => {
    if (id) {
      const result = findTodo(id);
      setTodo(result);
    }
  }, [id]);

  if (!todo) {
    return <div>잘못된 아이디 입니다.</div>;
  }

  //jsx
  return (
    <div>
      <h2>편집창</h2>
      {todo && <TodoEdit todo={todo} />}
    </div>
  );
}

export default TodoEditPage;
