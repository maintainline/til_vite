# 카운터 예제 (Context API / useReducer)

## 1. 기본셋팅

- App.jsx

```jsx
function App() {
  return <div>App</div>;
}

export default App;
```

## 2. `CounterContext` 를 생성 및 관리

- /src/contexts/`counter` 폴더 생성
- 예) /src/contexts/`theme` 폴더 생성
- 예) /src/contexts/`user` 폴더 생성
- 예) /src/contexts/`bucket` 폴더 생성

## 3. CounterContext.jsx 파일 생성

- /src/contexts/counter/CounterContext.jsx

```jsx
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
```

- App.jsx

```jsx
import { CounterProvider, useCounter } from "./contexts/counter/CounterContext";

//-------------컴포넌트
// /src/components/CounterComponent.jsx
const CounterComponent = () => {
  // -------------------------방법 1. value를 안정했을때,
  // const { state, dispatch } = useContext(CounterContext);
  // const add = () => {
  //   // 밑에 한줄 코드로도 가능하나 가독성이 떨어짐
  //   // dispatch({ type: "ADDNUM", payload: 5 });

  //   const obj = { type: "ADDNUM", payload: 5 };
  //   dispatch(obj);
  // };
  // -------------------------방법 1.

  //-------------------------방법 2. 커스텀훅
  const { v, addnum } = useCounter();

  return (
    <div>
      {v}카운터이지요<button onClick={() => addnum(5)}>5 증가</button>
    </div>
  );
  //-------------------------방법 2. 커스텀훅
};
//-------------컴포넌트

function App() {
  return (
    <CounterProvider>
      <CounterComponent />
    </CounterProvider>
  );
}

export default App;
```

## 4. 파일 분리

- /src/components/counter/initialState.js

```js
export const initialState = {
  count: 0,
};
```

- /src/components/counter/constants.js

```js
export const ACTIONS = {
  INCREMENT: "INCREMENT",
  DECREMENT: "DECREMENT",
  RESET: "RESET",
  ADDNUM: "ADDNUM",
};
```

- /src/components/counter/reducer.js

```js
import { ACTIONS } from "./constants";

export function reducer(state, action) {
  switch (action.type) {
    case ACTIONS.INCREMENT:
      return { ...state, count: state.count + 1 };
    case ACTIONS.DECREMENT:
      return { ...state, count: state.count - 1 };
    case ACTIONS.RESET:
      return { ...state, count: 0 };
    case ACTIONS.ADDNUM:
      return { ...state, count: state.count + action.payload };
    default:
      return state;
  }
}
```

- /src/components/counter/actions.js

```js
import { ACTIONS } from "./constants";

export const incrementAction = () => ({ type: ACTIONS.INCREMENT });
export const decrementAction = () => ({ type: ACTIONS.DECREMENT });
export const resetAction = () => ({ type: ACTIONS.RESET });
export const addnumAction = a => ({ type: ACTIONS.ADDNUM, payload: a });
```

- /src/components/counter/context.jsx

```jsx
import { createContext, useReducer } from "react";
import {
  addnumAction,
  decrementAction,
  incrementAction,
  resetAction,
} from "./actions";
import { initialState } from "./initialState";
import { reducer } from "./reducer";

//1. 컨택스트 생성
export const CounterContext = createContext();
//2. 프로바이더 생성
export function CounterProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  const value = {
    v: state.count,
    increment: () => dispatch(incrementAction()),
    decrement: () => dispatch(decrementAction()),
    reset: () => dispatch(resetAction()),
    add: a => dispatch(addnumAction(a)),
  };

  return (
    <CounterContext.Provider value={value}>{children}</CounterContext.Provider>
  );
}
```

- /src/components/counter/useCounter.js

```js
import { useContext } from "react";
import { CounterContext } from "./context";

export function useCounter() {
  const ctx = useContext(CounterContext);
  if (!ctx) {
    throw new Error("에러입니다.");
  }
  return ctx;
}
```

# 테마 설정 예제

- /src/contexts/theme/ThemeContext.jsx

```jsx
import { createContext, useContext, useReducer } from "react";

// 1. 초기값 설정
const initialState = {
  theme: "white",
  fontSize: 14,
};
// 2. 리듀서
function reducer(state, action) {
  switch (action.type) {
    case "BLACK":
      return { ...state, theme: "black" };
    case "GREEN":
      return { ...state, theme: "green" };
    case "BASIC":
      return { ...state, theme: "white" };
    default:
      return state;
  }
}
// 3. 컨텍스트
const ThemeContext = createContext();

// 4. 프로바이더
export function ThemeProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  const value = {
    theme: state.theme,
    fontSize: state.fontSize,
    blackTheme: dispatch({ type: "BLACK" }),
    greenTheme: dispatch({ type: "GREEN" }),
    basicTheme: dispatch({ type: "BASIC" }),
  };

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}

// 5. 커스텀
export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error("테마 컨텍스트가 없습니다.");
  }
  return ctx;
}
```

- 사용 예제 App.jsx (TailWind 사용시)

```jsx
const Popup = () => {
  const { theme, fontSize } = useTheme();
  return <div className={`bg-${theme}-500 font-[${fontSize}px]`}>팝업창</div>;
};
```
