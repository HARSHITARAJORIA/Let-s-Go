import React,{useEffect} from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'

const CaptainLogout = () => {
    const navigate = useNavigate();

  useEffect(() => {
    console.log("logout called");
    const token = localStorage.getItem('token');

    axios.get(`${import.meta.env.VITE_BASE_URL}/captains/logout`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then((response) => {
        if (response.status === 200) {
          localStorage.removeItem('token');
          navigate('/login');
        }
      })
      .catch((error) => {
        console.error("Logout failed:", error);
        // Optional: navigate to login anyway, or show a message
        localStorage.removeItem('token');
        navigate('/login');
      });
  }, [navigate]);
  return (
    <div>
      
    </div>
  )
}

export default CaptainLogout
