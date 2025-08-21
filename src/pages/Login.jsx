// import React, { useContext, useState } from 'react'
// import { assets } from '../assets/assets'
// import { useNavigate } from 'react-router-dom'
// import { AppContent } from '../context/AppContext'
// import axios from 'axios'
// import { toast } from 'react-toastify'

// const Login = () => {

//   const navigate = useNavigate()

//   const {backendUrl, setisLoggedin} = useContext(AppContent)
//   const [state, setState] = useState("Sign Up")
//   const [name, setName] = useState("")
//   const [email, setEmail] = useState("")
//   const [password, setPassword] = useState("")

//   const toggleState = () => {
//     setState(state === "Sign Up" ? "Login" : "Sign Up")
//   }

//   const  onSubitHandler = async (e)=>{
//     try {
//       e.preventDefault();

//       axios.defaults.withCredentials = true
//       if(state == "Sign Up"){
//         const {data} = await axios.post(backendUrl + '/api/auth/register',{name, email, password})

//         if(data.success){
//           setisLoggedin(true)
//           navigate('/')
//         }else{
//           toast.error(data.message)
//         }
//       } else {
//         const {data} = await axios.post(backendUrl + '/api/auth/login',{email, password})

//         if(data.success){
//           setisLoggedin(true)
//           navigate('/')
//         }else{
//           toast.error(data.message)
//         }



//       }
//     } catch (error) {
//       toast.error(data.message)
//     }
//   }

//   return (
//     <div className='flex items-center justify-center min-h-screen px-6 sm:px-0 bg-gradient-to-br from-blue-200 to-purple-400 relative'>
//       {/* Logo */}
//       <img onClick={()=>navigate('/')} src={assets.logo} alt="Logo" className='absolute left-5 sm:left-20 top-5 w-28 sm:w-32 cursor-pointer'/>

//       {/* Login/Signup Box */}
//       <div className='bg-white p-8 rounded-2xl shadow-lg w-full max-w-md'>
//         <h2 className='text-2xl sm:text-3xl font-semibold text-gray-800 text-center'>
//           {state === 'Sign Up' ? 'Create Account' : 'Welcome Back'}
//         </h2>
//         <p className='text-sm text-gray-600 text-center mb-6'>
//           {state === 'Sign Up' ? 'Create your account to get started' : 'Login to your account!'}
//         </p>

//         <form onSubmit={onSubitHandler} className='flex flex-col gap-4'>

//           {state === "Sign Up" && ( 
//             <div className='flex items-center gap-3 w-full px-5 py-3 rounded-full bg-gray-100'>
//               <img src={assets.person_icon} alt="" className='w-5 h-5'/>
//               <input 
//               onChange={e => setName(e.target.value)} 
//               value={name}
//               className='bg-transparent outline-none w-full' type="text" 
//               placeholder='Full name' required />
//             </div>
//           )}

//           <div className='flex items-center gap-3 w-full px-5 py-3 rounded-full bg-gray-100'>
//             <img src={assets.mail_icon} alt="" className='w-5 h-5'/>
//             <input 
//             onChange={e => setEmail(e.target.value)} 
//             value={email}
//             className='bg-transparent outline-none w-full' type="email" placeholder='Email address' required />
//           </div>

//           <div className='flex items-center gap-3 w-full px-5 py-3 rounded-full bg-gray-100'>
//             <img src={assets.password_icon} alt="" className='w-5 h-5'/>
//             <input 
//             onChange={e => setPassword(e.target.value)} 
//             value={password}
//             className='bg-transparent outline-none w-full' type="password" placeholder='Password' required />
//           </div>

//           {state === "Login" && (
//             <p onClick={()=>navigate('/reset-password')} className='text-right text-sm text-blue-700 cursor-pointer hover:underline'>
//               Forgot password? 
//             </p>
//           )}

//           <button className='w-full bg-blue-600 text-white py-2.5 rounded-full text-lg font-medium hover:bg-blue-700 transition'>
//             {state}
//           </button>

//           <p className='text-center text-sm text-gray-600 mt-4'>
//             {state === "Sign Up" ? (
//               <>
//                 Already have an account?{' '}
//                 <span
//                   className='text-blue-600 font-medium cursor-pointer hover:underline'
//                   onClick={toggleState}
//                 >
//                   Login here
//                 </span>
//               </>
//             ) : (
//               <>
//                 Don’t have an account?{' '}
//                 <span
//                   className='text-blue-600 font-medium cursor-pointer hover:underline'
//                   onClick={toggleState}
//                 >
//                   Sign up
//                 </span>
//               </>
//             )}
//           </p>
//         </form>
//       </div>
//     </div>
//   )
// }

// export default Login




import React, { useContext, useState } from 'react'
import { assets } from '../assets/assets'
import { useNavigate } from 'react-router-dom'
import { AppContent } from '../context/AppContext'
import axios from 'axios'
import { toast } from 'react-toastify'

const Login = () => {
  const navigate = useNavigate()
  const { backendUrl, setisLoggedin, getUserData} = useContext(AppContent)

  const [state, setState] = useState("Sign Up")
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const toggleState = () => {
    setState(state === "Sign Up" ? "Login" : "Sign Up")
  }

  const onSubmitHandler = async (e) => {
    e.preventDefault()
    try {
      axios.defaults.withCredentials = true

      if (state === "Sign Up") {
        const { data } = await axios.post(`${backendUrl}/api/auth/register`, {
          name,
          email,
          password,
        })

        if (data.success) {
          setisLoggedin(true)
          getUserData()
          navigate('/')
        } else {
          toast.error(data.message)
        }
      } else {
        const { data } = await axios.post(`${backendUrl}/api/auth/login`, {
          email,
          password,
        })

        if (data.success) {
          setisLoggedin(true)
          getUserData()
          navigate('/')
        } else {
          toast.error(data.message)
        }
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || "Something went wrong!")
    }
  }

  return (
    <div className='flex items-center justify-center min-h-screen px-6 sm:px-0 bg-gradient-to-br from-blue-200 to-purple-400 relative'>
      {/* Logo */}
      <img
        onClick={() => navigate('/')}
        src={assets.logo}
        alt="Logo"
        className='absolute left-5 sm:left-20 top-5 w-28 sm:w-32 cursor-pointer'
      />

      {/* Login/Signup Box */}
      <div className='bg-white p-8 rounded-2xl shadow-lg w-full max-w-md'>
        <h2 className='text-2xl sm:text-3xl font-semibold text-gray-800 text-center'>
          {state === 'Sign Up' ? 'Create Account' : 'Welcome Back'}
        </h2>
        <p className='text-sm text-gray-600 text-center mb-6'>
          {state === 'Sign Up'
            ? 'Create your account to get started'
            : 'Login to your account!'}
        </p>

        <form onSubmit={onSubmitHandler} className='flex flex-col gap-4'>

          {state === "Sign Up" && (
            <div className='flex items-center gap-3 w-full px-5 py-3 rounded-full bg-gray-100'>
              <img src={assets.person_icon} alt="" className='w-5 h-5' />
              <input
                onChange={e => setName(e.target.value)}
                value={name}
                className='bg-transparent outline-none w-full'
                type="text"
                placeholder='Full name'
                required
              />
            </div>
          )}

          <div className='flex items-center gap-3 w-full px-5 py-3 rounded-full bg-gray-100'>
            <img src={assets.mail_icon} alt="" className='w-5 h-5' />
            <input
              onChange={e => setEmail(e.target.value)}
              value={email}
              className='bg-transparent outline-none w-full'
              type="email"
              placeholder='Email address'
              required
            />
          </div>

          <div className='flex items-center gap-3 w-full px-5 py-3 rounded-full bg-gray-100'>
            <img src={assets.password_icon} alt="" className='w-5 h-5' />
            <input
              onChange={e => setPassword(e.target.value)}
              value={password}
              className='bg-transparent outline-none w-full'
              type="password"
              placeholder='Password'
              required
            />
          </div>

          {state === "Login" && (
            <p
              onClick={() => navigate('/reset-password')}
              className='text-right text-sm text-blue-700 cursor-pointer hover:underline'
            >
              Forgot password?
            </p>
          )}

          <button
            type="submit"
            className='w-full bg-blue-600 text-white py-2.5 rounded-full text-lg font-medium hover:bg-blue-700 transition'
          >
            {state}
          </button>

          <p className='text-center text-sm text-gray-600 mt-4'>
            {state === "Sign Up" ? (
              <>
                Already have an account?{' '}
                <span
                  className='text-blue-600 font-medium cursor-pointer hover:underline'
                  onClick={toggleState}
                >
                  Login here
                </span>
              </>
            ) : (
              <>
                Don’t have an account?{' '}
                <span
                  className='text-blue-600 font-medium cursor-pointer hover:underline'
                  onClick={toggleState}
                >
                  Sign up
                </span>
              </>
            )}
          </p>
        </form>
      </div>
    </div>
  )
}

export default Login
