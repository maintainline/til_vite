import { createContext, useContext, useReducer } from "react";

// 1. 초기 상태 값.
const initialState = {
  count: 0,
};
// 2. 리듀서 함수
// 밑에가 기본 !
// function reducer(state, action) {
//   switch (action.type) {
//     case "":
//       return;
//     default:
//       return state;
//   }
// }
// action : {type:글자, payload:전달값}
function reducer(state, action) {
  switch (action.type) {
    case "INCREMENT":
      return { ...state, count: state.count + 1 };
    case "DECREMENT":
      return { ...state, count: state.count - 1 };
    case "RESET":
      return { ...state, count: 0 };
    case "ADDNUM":
      return { ...state, count: state.count + action.payload };
    default:
      return state;
  }
}
// 3. 컨택스트 생성
const CounterContext = createContext();
// 4. 프로바이더 생성
export function CounterProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  // value 오타날수도있으니 state, dispatch 값 다 넣어버리고 사용하기
  const value = {
    v: state.count,
    increment: () => dispatch({ type: "INCREMENT" }),
    decrement: () => dispatch({ type: "DECREMENT" }),
    reset: () => dispatch({ type: "RESET" }),
    addnum: a => dispatch({ type: "ADDNUM", payload: a }),
  };

  return (
    <CounterContext.Provider value={value}>{children}</CounterContext.Provider>
  );
}
// 5. 커스텀 훅 ctx= context
export function useCounter() {
  const ctx = useContext(CounterContext);
  return ctx;
}
