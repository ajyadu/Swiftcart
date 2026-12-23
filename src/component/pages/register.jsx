import React,{useState} from 'react'
import "./register.css"

import { useAuth } from '../context/authcontext'
import { useNavigate,Link } from 'react-router-dom'

function Register(){

    const {register} = useAuth();
    const navigate = useNavigate();
    const [name,setName] = useState("");
    const [email,setEmail] = useState("");
    const [password,setPassword] = useState("");
    const [confirmPassword,setConfirmPassword] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();

        if(password !== confirmPassword){
            alert("Passwords do not match!");
            return;
        }
        const result = register(name,email,password);
        if(result.success){
            alert(result.message);
            navigate("/login");
        }else{
            alert(result.message);
        }
    };
    return(
        <div className='regester-container'>
            <form onSubmit={handleSubmit} className='register-form'>
                 
                <div className="register-header">
                        <h1>Register forms</h1>
                        <p>join us today! create your account.</p>
                </div>

                <div className='form-group'>
                    <label>Name : </label>
                    <input type="text" placeholder="Enter your name " value={name} onChange={(e)=>setName(e.target.value)}required />
                </div>
                <div className='form-group'>
                    <label>Email : </label>
                    
                    <input type="email" placeholder="Enter your email " value={email} onChange={(e)=>setEmail(e.target.value)}required />
                </div>
                <div className='form-group'>
                    <label>Password : </label>
                    
                    <input type="password" placeholder="Enter your password  " value={password} onChange={(e)=>setPassword(e.target.value)}required />
                </div>
                <div className='form-group'>
                    <label>Confirm Password : </label>
                   
                    <input type="password" placeholder="Enter your confirm password  " value={confirmPassword} onChange={(e)=>setConfirmPassword(e.target.value)}required />
                </div>
               
                    <button type='submit' className='register-btn'>Register</button>
                    <p className='login-link'>Already have an account ? <a href="/login">Login</a></p>
    
            </form>
        </div>
    )
}

export default Register
