import {useState,useContext} from 'react'
import { Link } from 'react-router-dom'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import { UserDataContext } from '../context/UserContext'
const UserLogin = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] =useState('');
    

    const [user, setUser] = useContext(UserDataContext);
    const navigate = useNavigate();
    const submitHandler=async (e)=>{
        e.preventDefault();
        const newuser=({
            email: email,
            password: password
        })
        

        
        const response=await axios.post(`${import.meta.env.VITE_BASE_URL}/users/login`, newuser);
        
        if(response.status===200){
          console.log(response.data);
        const data=response.data;
        setUser(data.user);
        localStorage.setItem('token', data.token);
        console.log("navigating");
        navigate('/home');

    }
    setEmail('');
        setPassword('');
        
    }
    
  return (
    <div>
        <div className='p-7 h-screen flex flex-col justify-between'>
        <div>
            <img className='w-16 mb-5' src="https://download.logo.wine/logo/Uber/Uber-Logo.wine.png"></img>
      <form onSubmit={(e)=>submitHandler(e)}>
        <h3 className='text-lg font-medium mb-2'>What's your email</h3>
        <input className='bg-[#eeeeee] mb-7 bg-white rounded px-4 py-2 border w-full text-lg placeholder:text-base' type="text" required placeholder='email@example.com' value={email} onChange={(e)=>{setEmail(e.target.value)}}/>
        <h3 className='text-lg font-medium mb-2'>Enter Password</h3>
        
        <input className=' mb-7 bg-white rounded px-4 py-2 border w-full text-lg placeholder:text-base' type="password" required placeholder='Enter Password' value={password} onChange={(e)=>{setPassword(e.target.value)}}/>
        <button className='bg-[#111] text-white font-semibold mb-7 rounded px-4 py-2 border w-full text-lg '>Login</button>
        <p className='text-center'>New here? <Link to='/signup' className='text-blue-600'>Create new Account</Link></p>
      </form>
        </div>
      <div>
        <Link to='/captain-login' className='bg-[#10b461] flex items-center justify-center text-white font-semibold mb-7 rounded px-4 py-2 border w-full text-lg placeholder:text-base'>Sign in as Captain</Link>
    </div>
    </div>
    
    </div>

  )
}

export default UserLogin
