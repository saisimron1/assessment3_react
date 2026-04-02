import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Card from './components/Card'
import ThemeButton from './components/ThemeButton'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <ThemeButton />
      <Card />
    </>
  )
}

export default App
