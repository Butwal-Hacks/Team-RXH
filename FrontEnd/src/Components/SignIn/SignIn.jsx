import {useState} from 'react'
import { Link, useNavigate } from 'react-router-dom'
import "../../assets/Style/Signin.css"
import { MdOutlineShield } from "react-icons/md";
import { IoIosArrowRoundForward } from "react-icons/io";
// import api from '../../assets/Axios/api';


function SignIn() {
    const navigate = useNavigate();
    const [email,setEmail] = useState("");
    const [password,setPassword] = useState("");
    
    var [formType,setFormType] = useState("SignIn");
    
    async function HandelSend(e){
    e.preventDefault();
    console.log('API Base URL:', import.meta.env.VITE_API_URL);
    console.log('Form Type:', formType);
    console.log('Endpoint:', formType === "SignIn" ? "/login" : "/users");
    console.log('Email:', email);
    try {
const response = await api.post(formType === "SignIn" ? "/login" : "/users", {
  email: email,
  password: password,
})
      console.log('Response:', response.data);
      if (response.data.access_token) {
        localStorage.setItem('token', response.data.access_token);
      }
      setEmail("");
      setPassword("");
      navigate("/stories");
    } catch (error) {
      console.error('Error saving reaction:', error)
      console.error('Error details:', error.response || error.message);
    }
  
    }

  return (
<div className="SignIn">
    <form method='post' className="FormContainer" onSubmit={HandelSend}>
        <div className='Holder'>
        <div className="Logo"><MdOutlineShield className="LogoImg"/></div>
           {formType =="SignIn" ? (
            <>
            <h2>Welcome Back</h2>
            <p>Sign in to access your private support space</p>
            </>
           ):(
             <>
            <h2>Create your Safe Space</h2>
            <p>Join our community of support and healing</p>
            </>
           )}
        <div className='BtnContainer'>
            <button onClick={
                (e)=> {e.preventDefault();
                setFormType("SignIn");
            }} className={`btn ${formType==="SignIn" ? "active": ""}`}
            >Sign In</button>
            <button onClick={
                (e)=>{ e.preventDefault();
                setFormType("Create");
                }
            } className={`btn ${formType==="Create" ? "active": ""}`}>Create Account </button>
        </div>

        <div className="InputContainer">
            <label htmlFor="email">Email:</label>
            <input type="email" required placeholder='Enter Your Email' id='email' value={email} onChange={(e) => setEmail(e.target.value)} />
        </div>
        <div className="InputContainer">
            <label htmlFor="password">Password:</label>
            <input type="password" required placeholder={`${formType==="SignIn" ? "Enter Your Password": "Create a Password"}`} id='password' value={password} onChange={(e) => setPassword(e.target.value)} />
        </div>

        <button type='submit'> {formType !=="SignIn" ? ("Create Account"):("Sign In")} <IoIosArrowRoundForward className='arrow' /></button>
        </div>
        
        <div className="privacy">
           <span> < MdOutlineShield  className='shield'/></span>
            <span> <p>Your privacy is our priority. All data is encrypted, and you can delete your account at any time.</p></span>
        </div>
    </form>
    <p>In immediate danger? 
    <Link to="/safety"className='SignInSafety'>Access emergency resources</Link>
    </p>
   {}
</div>

  )
}

export default SignIn