import React, { useState } from "react";

const Home = () => {

  const [count, setCount] = useState(0);

  function handleClick() {
    setCount(count + 1);
  }

  return (
    <div>
      <h1>Count {count}</h1>
      <button onClick={handleClick}>Click</button>
    </div>
  );
};

export default Home;




