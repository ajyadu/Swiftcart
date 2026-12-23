import React,{useState} from "react"
import "./login.css"

import { useAuth } from "../context/authcontext"
import { useNavigate,Link } from "react-router-dom"

function Login(){
    const {login} = useAuth();
    const navigate = useNavigate();

    const [email,setEmail] = useState("");
    const [password,setPassword] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        const result = login(email, password);
        if(result.success){
            alert(result.message);
            navigate("/");
        }else{
            alert(result.message);
        }
    };

    return(
        <div className="register-container">

            <form onSubmit={handleSubmit} className="register-form">
                <div className="register-header">
                    <h1>login forms</h1>
                    <p>login to your account.</p>
                </div>
                
                <div className='form-group'>
                    <label>Email : </label>
                    <input type="email" placeholder="Enter your email " value={email} onChange={(e)=>setEmail(e.target.value)}required />
                </div>
                <div className='form-group'>
                    <label>Password : </label>
                    <input type="password" placeholder="Enter your password " value={password} onChange={(e)=>setPassword(e.target.value)}required   />
                </div>
                    <button type="submit" className="register-btn">Login</button>
                    <p className="login-link">haven't an account ? <a href="/register">Register</a></p>
               
            </form>
        </div>
    )
}

export default Login