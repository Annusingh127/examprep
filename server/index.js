// const express=require('express');
// const cors=require('cors');
// const mongoose=require('mongoose');
// const app=express();
// app.use(cors());
// app.use(express.json());
// connect mongodb
// const URL='mongodb://localhost:27017/examprep'
// mongoose.connect(URL)
// .then(()=>{
//     console.log("Successfully Connected")
// })
// .catch((er)=>{
//     console.error(er);
// })
//Api started

// app.use('/api/examinee',require('./routes/examineeRoute'))
// //admin api started
// app.use('/api/admin',require ('./routes/adminRoute'));
// //admin api ended
// //sessio api
//  app.use('/api/session/',require('./routes/sessionRoute'))
//  //Subject Api
//  const subjectRoute = require('./routes/subjectRoute');
// app.use('/api/subject', subjectRoute);

// app.use('/api/question/',require('./routes/questionRoute'))
// app.use('/api/exams', require('./routes/examinationRoute'));

// app.use('/api/examinee/login',require ('./routes/examineeRoute'));
// app.use('/api/contact',require('./routes/contactRoute'));
// //Api ended
// app.listen(5000,()=>{
//     console.log("server connect on http://localhost:5000");

// })

const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Connect MongoDB
const URL = 'mongodb://localhost:27017/examprep';
mongoose.connect(URL)
  .then(() => {
    console.log("Successfully Connected to MongoDB");
  })
  .catch((err) => {
    console.error("MongoDB Connection Error:", err);
  });

// Routes
app.use('/api/examinee', require('./routes/examineeRoute'));
app.use('/api/admin', require('./routes/adminRoute'));
app.use('/api/session', require('./routes/sessionRoute'));
app.use('/api/subject', require('./routes/subjectRoute'));
app.use('/api/question', require('./routes/questionRoute'));
app.use('/api/exams', require('./routes/examinationRoute'));
app.use('/api/contact', require('./routes/contactRoute'));
app.use('/api/admin',require('./routes/adminDashRoute'));
// Start Server
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
