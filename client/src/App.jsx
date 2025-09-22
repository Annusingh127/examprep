import { useState } from "react";

import { BrowserRouter as Router, Routes, Route } from "react-router";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Session from "./Admin/Session";
import Registration from "./pages/Registration";
import Dashboard from "./Admin/Dashboard";
import Examinee from "./Admin/Examinee";
import AdminLogin from "./Admin/AdminLogin";
import Subject from "./Admin/Subject";
import UserDashbord from "./User/UserDashboard";
import QuestionBank from "./Admin/QuestionBank";
import Examination from "./Admin/Examination";
import AdminChangePassword from "./Admin/AdminChangePassword";
import UserChangePassword from "./User/UserChangePassword";
import Profile from "./User/profile";
import RepoartGeneration from "./Admin/RepoartGeneration";
import Result from "./Admin/Result";
import AdminContactUs from "./Admin/AdminContactUs";
import UserContactUs from "./User/UserContactUs";
// import MyExam from "./User/MyExam";
import MyExam from "./User/Myexam";
import GetExam from "./User/GetExam";
import UserResult from "./User/Result";
import ExamResultsDeclaration from "./Admin/ExamResultDeclaration";


function App() {
  return (
    <>
 
       <Router>
        <Routes>
          <Route path="/" element={<Login />}></Route>
          <Route path="/registration" element={<Registration />}></Route>
          <Route path="/adlogin" element={<AdminLogin />}></Route>

           {/* admin route  */}
          <Route path="/admin" element={<Dashboard />}>
            <Route index element={<div style={{color:"white"}}>Welcome Admin 👋</div>} />
            <Route path="session" element={<Session />} />
            <Route path="subject" element={<Subject />} />
            <Route path="examinee" element={<Examinee />} />
            <Route path="question-bank" element={<QuestionBank/>} />
            <Route path="examination" element={<Examination/>} />
            <Route path="change-password" element={<AdminChangePassword/>}/>
            <Route path="repoart-generation" element={<RepoartGeneration/>}/>
            <Route path="result-declaration" element={<ExamResultsDeclaration/>}/>
            <Route path="result" element={<Result/>}/>
            <Route path ='contactus' element = {<AdminContactUs/>}/>
          </Route>

          {/* {user Dashboard} */}
          <Route path="/user" element={<UserDashbord/>}>
          <Route path="changepassword" element={<UserChangePassword/>}/>
          <Route path="profile" element ={<Profile/>}/>
          <Route path="contactus" element = {<UserContactUs/>}/>
          <Route path="myexam" element = {<MyExam/>}/>
          
          <Route path="getexam/:id" element={<GetExam/>}/>
          <Route path="result" element={<UserResult/>}/>
          </Route>
        </Routes>
      </Router>
   
    </>
  );
}

export default App;
