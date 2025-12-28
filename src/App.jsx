import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './App.css'
import Crud from './pages/Crud'

function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route path='/crud' element={<Crud/>}></Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
