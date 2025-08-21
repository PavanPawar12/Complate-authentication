// import React from 'react'
// import { Routes, Route } from 'react-router-dom'
// import Login from './pages/Login'
// import Home from './pages/Home'
// import EmailVerify from './pages/EmailVerify'
// import ResetPassword from './pages/ResetPassword'
// import { ToastContainer} from 'react-toastify';
// import 'react-toastify/ReactToastify.css'
// const App = () => {
//   return (
//     <div>
//       <Routes>
//         <ToastContainer/>
//         <Route path='/' element={<Home/>}/>
//         <Route path='/login' element={<Login/>}/>
//         <Route path='/email-verify' element={<EmailVerify/>}/>
//         <Route path='/reset-passwod' element={<ResetPassword/>}/>
        
//       </Routes>
//     </div>
//   )
// }

// export default App;



import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Login from './pages/Login'
import Home from './pages/Home'
import EmailVerify from './pages/EmailVerify'
import ResetPassword from './pages/ResetPassword'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'  // ✅ small typo fixed

const App = () => {
  return (
    <div>
      {/* ✅ ToastContainer should be outside <Routes> */}
      <ToastContainer />

      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/login' element={<Login />} />
        <Route path='/email-verify' element={<EmailVerify />} />
        <Route path='/reset-password' element={<ResetPassword />} /> {/* ✅ fixed typo here */}
      </Routes>
    </div>
  )
}

export default App
