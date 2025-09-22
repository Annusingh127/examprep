import React from 'react'
import { useState } from 'react'
import { Link } from 'react-router'
import axios from 'axios';
const AdminLogin = () => {
    const [form , setForm] = useState({
        email:"",
        password:"",
    });
    const handleChange = (e)=>{
        // console.log(e.target.value)
        const {name,value} = e.target;
        setForm((prev)=>({...prev,[name]:value}));
        // console.log(form);
    }
    const handleSubmit = async (e)=>{
        e.preventDefault();
        const res = await axios.post('http://localhost:5000/api/admin/login',form);
         
        if(res.data.message == "Login Successfully"){
            localStorage.setItem("role",res.data.admin.role);
            localStorage.setItem("email",res.data.admin.email);
            window.location.href = '/admin';
        }else{
            window.alert("your email or password are incorrect");
        }
    }
  return (
    <div className="body-2">
      
      <div className="containers">
        <div className="curved-shape"></div>
        <div className="formbox Login">
          <h2>Admin Login</h2>
          <form action="#" onSubmit={handleSubmit}>
            <div className="input-box1">
              <input type="email" name='email' required onChange={handleChange} />
              <label htmlFor=""> Username</label>
              <i className="fa-solid fa-user"></i>
            </div>

            <div className="input-box1">
              <input type="password" required  name='password' onChange={handleChange}/>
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
  )
}

export default AdminLogin
