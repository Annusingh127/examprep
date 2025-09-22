import React, { useState } from "react";
//import {FaUser} from "react-icons/fa";
import { Link } from "react-router";
import axios from "axios";
import "../style/login.css";

const Login = () => {
  const[data,formData]=useState({
    email:'',
    password:''
  })
  const handleChange=(e)=>{
    // console.log(e.target.value);
    const{name,value}=e.target
    formData((prev)=>({...prev,[name]:value}));
    // console.log(data);
  }
  const handleSubmit=async(e)=>{
    e.preventDefault();
    const res=await axios.post('http://localhost:5000/api/examinee/login',data);
    console.log(res.data);
 
    if(res.data.message=="Login Successfully"){
      localStorage.setItem("userRole",res.data.user.role)
        localStorage.setItem("userEmail",res.data.user.email)
        localStorage.setItem('userId',res.data.user.id)
        window.location.href='/user'
    }

  }
  return (
    <div className="body-2">
      
      <div className="containers">
        <div className="curved-shape"></div>
        <div className="formbox Login">
          <h2>Login</h2>
          <form action="#" onSubmit={handleSubmit}>
            <div className="input-box1">
              <input type="email" name="email" required 
              onChange={handleChange}/>
              <label htmlFor=""> Username</label>
              <i className="fa-solid fa-user"></i>
            </div>

            <div className="input-box1">
              <input type="password" name="password" required onChange={handleChange}/>
              <label htmlFor="">Password</label>
              <i className="fa-solid fa-lock"></i>
            </div>
            <div className="input-box1">
              <button className="button" type="submit">
                Login
              </button>
            </div>
            <div className="regi-link">
              <p>
                Don't have an acccount?
                <Link to="/registration" className="signUpLink">
                  signup
                </Link>
              </p>
            </div>
          </form>
        </div>
        <div className="info-content Login">
          <h2>WELCOME BACK !</h2>
          <p>
          if you are registered please login !
          </p>
        </div>
      </div>
    </div>
  );
};
export default Login;
