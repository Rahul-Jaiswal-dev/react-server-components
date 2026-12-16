"use client";

import { useState } from "react";
// in thi example, client component is not at all executed at server
// rsc contains url of js bundle for the client component
export function Counter() {
  const [count, setCount] = useState(0);
  console.log('Count:', count);
  const increment = () => {
    setCount(count + 1);
  };

  return <button onClick={increment}>{count}</button>;
}
