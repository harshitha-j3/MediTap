// import axios from 'axios'
// import React, { useContext, useState } from 'react'
// import { DoctorContext } from '../context/DoctorContext'
// import { AdminContext } from '../context/AdminContext'
// import { toast } from 'react-toastify'

// const Login = () => {

//   const [state, setState] = useState('Admin')

//   const [email, setEmail] = useState('')
//   const [password, setPassword] = useState('')

//   const backendUrl = import.meta.env.VITE_BACKEND_URL

//   const { setDToken } = useContext(DoctorContext)
//   const { setAToken } = useContext(AdminContext)

//   const onSubmitHandler = async (event) => {
//     event.preventDefault();

//     if (state === 'Admin') {

//       const { data } = await axios.post(backendUrl + '/api/admin/login', { email, password })
//       if (data.success) {
//         setAToken(data.token)
//         localStorage.setItem('aToken', data.token)
//       } else {
//         toast.error(data.message)
//       }

//     } else {

//       const { data } = await axios.post(backendUrl + '/api/doctor/login', { email, password })
//       if (data.success) {
//         setDToken(data.token)
//         localStorage.setItem('dToken', data.token)
//       } else {
//         toast.error(data.message)
//       }

//     }

//   }

//   return (
//     <form onSubmit={onSubmitHandler} className='min-h-[80vh] flex items-center'>
//       <div className='flex flex-col gap-3 m-auto items-start p-8 min-w-[340px] sm:min-w-96 border rounded-xl text-[#5E5E5E] text-sm shadow-lg'>
//         <p className='text-2xl font-semibold m-auto'><span className='text-primary'>{state}</span> Login</p>
//         <div className='w-full '>
//           <p>Email</p>
//           <input onChange={(e) => setEmail(e.target.value)} value={email} className='border border-[#DADADA] rounded w-full p-2 mt-1' type="email" required />
//         </div>
//         <div className='w-full '>
//           <p>Password</p>
//           <input onChange={(e) => setPassword(e.target.value)} value={password} className='border border-[#DADADA] rounded w-full p-2 mt-1' type="password" required />
//         </div>
//         <button className='bg-primary text-white w-full py-2 rounded-md text-base'>Login</button>
//         {
//           state === 'Admin'
//             ? <p>Doctor Login? <span onClick={() => setState('Doctor')} className='text-primary underline cursor-pointer'>Click here</span></p>
//             : <p>Admin Login? <span onClick={() => setState('Admin')} className='text-primary underline cursor-pointer'>Click here</span></p>
//         }
//       </div>
//     </form>
//   )
// }

// export default Login






import React, { useContext, useState } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import { DoctorContext } from '../context/DoctorContext';
import { AdminContext } from '../context/AdminContext';

const Login = () => {
  const [state, setState] = useState('Admin'); // 'Admin' or 'Doctor'
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const backendUrl = import.meta.env.VITE_BACKEND_URL;

  const { setDToken } = useContext(DoctorContext);
  const { setAToken } = useContext(AdminContext);

  const onSubmitHandler = async (event) => {
    event.preventDefault();
    console.log('Login button clicked!', { state, email }); // ✅ debug log

    try {
      let response;
      if (state === 'Admin') {
        console.log('Submitting Admin login...');
        response = await axios.post(`${backendUrl}/api/admin/login`, { email, password });
        console.log('Admin login response:', response.data);
        if (response.data.success) {
          setAToken(response.data.token);
          localStorage.setItem('aToken', response.data.token);
          toast.success('Admin logged in!');
        } else {
          toast.error(response.data.message || 'Admin login failed');
        }
      } else {
        console.log('Submitting Doctor login...');
        response = await axios.post(`${backendUrl}/api/doctor/login`, { email, password });
        console.log('Doctor login response:', response.data);
        if (response.data.success) {
          setDToken(response.data.token);
          localStorage.setItem('dToken', response.data.token);
          toast.success('Doctor logged in!');
        } else {
          toast.error(response.data.message || 'Doctor login failed');
        }
      }
    } catch (error) {
      console.error('Axios error:', error);
      toast.error('Something went wrong. Check console.');
    }
  };

  return (
    <form onSubmit={onSubmitHandler} className="min-h-[80vh] flex items-center">
      <div className="flex flex-col gap-3 m-auto items-start p-8 min-w-[340px] sm:min-w-96 border rounded-xl text-[#5E5E5E] text-sm shadow-lg">
        <p className="text-2xl font-semibold m-auto">
          <span className="text-primary">{state}</span> Login
        </p>

        <div className="w-full">
          <p>Email</p>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="border border-[#DADADA] rounded w-full p-2 mt-1"
          />
        </div>

        <div className="w-full">
          <p>Password</p>
          <input
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="border border-[#DADADA] rounded w-full p-2 mt-1"
          />
        </div>

        <button
          type="submit" // ✅ must be submit
          className="bg-primary text-white w-full py-2 rounded-md text-base"
        >
          Login
        </button>

        {state === 'Admin' ? (
          <p>
            Doctor Login?{' '}
            <span
              onClick={() => setState('Doctor')}
              className="text-primary underline cursor-pointer"
            >
              Click here
            </span>
          </p>
        ) : (
          <p>
            Admin Login?{' '}
            <span
              onClick={() => setState('Admin')}
              className="text-primary underline cursor-pointer"
            >
              Click here
            </span>
          </p>
        )}
      </div>
    </form>
  );
};

export default Login;
