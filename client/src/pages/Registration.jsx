import React, { useEffect, useState } from "react";
import "../App.css";
import { Link } from "react-router";
import axios from 'axios';
import {
  FaUser,
  FaEnvelope,
  FaLock,
  FaPhone,
  FaHome,
  FaUniversity,
  FaInfoCircle,
  FaGraduationCap,
} from "react-icons/fa";
// import { Link } from 'react-router';
const Registation = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    number: "",
    address: "",
    password: "",
    college: "",
    qualification: "",
    session: "",
  });
  const [sessions, setSessions] = useState([]);
  const handlefetch=async()=>{
    try{
      const res=  await axios.get("http://localhost:5000/api/session/");
      setSessions(res.data.data)
      console.log(res.data);
    }
    catch (er){
      console.log(er);

    }
  }
  useEffect(()=>{
    handlefetch();
  },[])
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(
        "http://localhost:5000/api/examinee",
        formData
      );
      alert("Examinee Registerd !");
      setFormData({
        name: "",
        email: "",
        number: "",
        address: "",
        password: "",
        college: "",
        qualification: "",
        session: "",
      });
    } catch (err) {
      console.err("Submission error", err);
      alert("Failed to registration");
    }
  };
  return (
    <div className="login-container d-flex justify-content-center align-items-center">
      <div className="login-box">
        <div className="login-form-section">
          <h2 className="text-white mb-4">Sign Up</h2>
          <form onSubmit={handleSubmit} className="form-box">
            <div className="form-group-2 position-relative mb-4">
              <div className="box-2">
                <label htmlFor="username" className="form-label lable">
                  user name <FaUser className="input-icon" />
                </label>
                <input
                  type="text"
                  id="username"
                  className="form-control input-field "
                  placeholder="Username"
                  value={formData.name}
                  onChange={handleChange}
                  name="name"
                  required
                />
              </div>

              <div className="box-2">
                <label htmlFor="username" className="form-label lable">
                  contact <FaPhone className="input-icon" />
                </label>
                <input
                  type="text"
                  id="contact"
                  className="form-control input-field"
                  placeholder="contact"
                  value={formData.number}
                  onChange={handleChange}
                  name="number"
                  required
                />
              </div>
            </div>

            <div className="form-group-2 position-relative mb-4">
              <div className="box-2">
                <label htmlFor="username" className="form-label lable">
                  Mail <FaEnvelope className="input-icon" />
                </label>
                <input
                  type="Mail"
                  id="Mail"
                  className="form-control input-field"
                  placeholder="Mail"
                  value={formData.email}
                  onChange={handleChange}
                  name="email"
                  required
                />
              </div>

              <div className="box-2">
                <label htmlFor="username" className="form-label lable">
                  Password <FaLock className="input-icon" />
                </label>
                <input
                  type="Password"
                  id="Password"
                  className="form-control input-field"
                  placeholder="Password"
                  value={formData.password}
                  onChange={handleChange}
                  name="password"
                  required
                />
              </div>
            </div>

            <div className="form-group-2 position-relative mb-4">
              <div className="box-2">
                <label htmlFor="username" className="form-label lable">
                  Address <FaHome className="input-icon" />
                </label>
                <input
                  type="text"
                  id="Address"
                  className="form-control input-field"
                  placeholder="Address"
                  value={formData.address}
                  onChange={handleChange}
                  name="address"
                  required
                />
              </div>

              <div className="box-2">
                <label htmlFor="username" className="form-label lable">
                  College <FaUniversity className="input-icon" />
                </label>
                <input
                  type="text"
                  id="College"
                  className="form-control input-field"
                  placeholder="College"
                  value={formData.college}
                  onChange={handleChange}
                  name="college"
                  required
                />
              </div>
            </div>

            <div className="form-group-2 position-relative mb-4">
              <div className="box-2">
                <label htmlFor="qualification" className="form-label lable">
                  Qualification <FaGraduationCap className="input-icon" />
                </label>
                <input
                  type="text"
                  id="qualification"
                  className="form-control input-field"
                  placeholder="Qualification"
                  value={formData.qualification}
                  onChange={handleChange}
                  name="qualification"
                  required
                />
              </div>

              <div className="box-2">
                <label htmlFor="status" className="form-label lable">
                  Session <FaInfoCircle className="input-icon" />
                </label>

                {/* <input
      type="text"
      id="status"
      className="form-control input-field"
      placeholder="State"
    /> */}
                <select
                  className="form-control input-field"
                  id="status"
                  type="text"
                  name="session"
                  value={formData.session}
                  onChange={handleChange}
                  required
                >
                  <option value="">select session</option>
                  {sessions.map((item)=>(
                    <option value={item._id} key={item._id}>{item.name}</option>

                  ))}
                </select>
              </div>
            </div>

            <button type="submit"    className="btn btn-login w-100 mb-3">Sign Up</button>
            <p className="text-white">
              If alrady have an accont <Link to="/">Login Up</Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};
export default Registation;