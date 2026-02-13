import { useState } from 'react'

function App() {
  // component
  // props
  // useState
  // eventhandling onClick
  // conditional rendering
  // functions like map filter
  // forms introduces onChange
  // useEffect
  // useRef
  // route
  // more hooks useContext
  const [count1, setCount1] = useState(0);
  const [count2, setCount2] = useState(0);
  const fun=()=>{
    console.log(`pants: ${count1}`);
    console.log(`shirts: ${count2}`);
    console.log(`Total :${count1*10+count2*8}`);₹
  }
  const reset=()=>{
    setCount1(0);
    setCount2(0);
  }
  return (
    <>
      <button onClick={()=>setCount1(count1+1)}>Pant : 10$ </button>
      <button onClick={()=>setCount2(count2+1)}>shirt : 8$</button>
      <button onClick={fun}>Calculate</button>
      <button onClick={reset}>reset</button>
    </>
  );
}

export default App;