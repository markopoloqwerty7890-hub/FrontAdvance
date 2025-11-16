import { useState } from 'react'
import './App.css'
import Post from './components/Post'
import WelcomeMessage from './components/WalcomMessage'
const name = 'Meret'
const posts = [
  {id: 1, title: 'Meret'}
]
const App = () => {
  const [count, setCount] = useState(0)
  const onClickBtn = () => {
    setCount(count + 1)
    console.log('count', count);
  }
  const onClickMin = () => {
    setCount(count - 1)
    console.log('count', count)
  }

  return (
    <>
      <button onClick={onClickBtn}>+</button>
      <button onClick={onClickMin}>-</button>
      <h3>{count}</h3>
      <WelcomeMessage username={name} />
    </>
  )
}

export default App
