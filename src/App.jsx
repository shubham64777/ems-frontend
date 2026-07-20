import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import ListEmployeeComponent from './components/ListEmployeeComponent'
import {BrowserRouter, Routes, Route} from 'react-router-dom'
import EmployeeComponent from './components/EmployeeComponent'

function App() {
  const [count, setCount] = useState(0)

  return (
    <BrowserRouter>
    <Routes>
      <Route path='/' element = {<ListEmployeeComponent />}></Route>
      <Route path='/employees' element = {<ListEmployeeComponent />}></Route>
      <Route path='/add-employees' element = {<EmployeeComponent/>}></Route>
      <Route path='/update-employees/:id' element = {<EmployeeComponent />}></Route>
    </Routes>
   
    </BrowserRouter>
  )
}

export default App
