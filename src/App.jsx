import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Card from './component/Card'

function App() {
  const [count, setCount] = useState(0)
  let myObj={
    username:"hitesh",
    age:21
  }

  return (
    <>
    <h1 className='bg-blue-400 text-black p-4 rounded-x mb-4'>talwind</h1>
    <div className="bg-blue-500 w-full">
  Hello Tailwind 😎
</div>
<Card userName="chai code" btnText="click me"/>
<Card userName="dhruv" btnText="visit me"/>

    </>
  )
}

export default App
