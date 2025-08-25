import React, { useState } from 'react';


function App() {
  const [likes, setLikes] = useState(4) // это компонет чтобы изменялось значение likes это значениеб, setLikes это функция
  const [value, setValue] = useState('This input') // это компонет чтобы изменялось значение value это значениеб, setValue это функция
  const [reason, setReason] = useState('Pro')

  function Increment(){
    setLikes(likes + 1) // функция вот 
  }
  function Decrement(){
    setLikes(likes - 1)
  }

  return (
    <div>
      <main>
        <h1>{value}, {reason}, {likes}</h1>
        <input 
        type="text" 
        value={value} 
        onChange={event => setValue(event.target.value)}
        />
        <select value={reason} onChange={event => setReason(event.target.value)}>
          <option value="Noob">Noob</option>
          <option value="Pro">Pro</option>
          <option value="Hacker">Hacker</option>
        </select>
        <button onClick={Increment}>Increment</button>
        <button onClick={Decrement}>Decrement</button>
      </main>
    </div>
  )
}

export default App;