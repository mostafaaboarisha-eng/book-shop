import { Route, Routes } from 'react-router-dom'
import { BrowserRouter} from 'react-router-dom'
import HomePage from './pages/HomePage'
import About from './pages/About'
import Books from './pages/Books'


export default function App() {
  return (
    <>
    <BrowserRouter>
    <Routes>
      <Route path='/' element={<HomePage />}/>
      <Route path="Books" element={<Books />}/>
      <Route path="About" element={<About />}/>
    </Routes>
    </BrowserRouter>
    
    </>
  )
}
