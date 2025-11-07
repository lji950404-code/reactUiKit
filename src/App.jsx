import { useState } from 'react'
import './App.css'
import Button from './Component/button'

function App() {


  return (
    <div className="App">
      <Button content="Click me" onClick={() => alert('Button clicked')} />
    </div>  
  )
}

export default App

