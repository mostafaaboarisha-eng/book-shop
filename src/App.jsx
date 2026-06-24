import { Route, Routes } from 'react-router-dom'
import { BrowserRouter} from 'react-router-dom'
import HomePage from './pages/HomePage'
import About from './pages/About'
import Books from './pages/Books'
import LogIn from './pages/LogIn'
import SignUP from './pages/SignUp'
import ForgetPassword from './pages/ForgetPassword.jsx'
import AddCode from './pages/AddCode.jsx'
import ResetPassword from './pages/ResetPassword.jsx'


export default function App() {
  return (
    <>
    <BrowserRouter>
    <Routes>
      <Route path='/' element={<HomePage />}/>
      <Route path="Books" element={<Books />}/>
      <Route path="About" element={<About />}/>
      <Route path='Log in' element={<LogIn/>}/>
      <Route path='Sign up' element={<SignUP/>}/>
      <Route path='ForgetPassword' element={<ForgetPassword/>}/>
      <Route path='AddCode' element={<AddCode/>}/>
      <Route path='Reset' element={<ResetPassword/>}/>
      
    </Routes>
    </BrowserRouter>
    
    </>
  )
}
