import React, { useState, useEffect } from "react";
import axios from "axios";

const QuestionBank = () => {
  const [formData, setFormData] = useState({
    question: "",
    // subject:"",
    optionA: "",
    optionB: "",
    optionC: "",
    optionD: "",
    correctAnswer: "",
    subject: "",
  });
  const [subjects, setSubjects] = useState([]);
  const [data, setData] = useState([]);
  const [isEditing, setIsEditing] = useState(false);
  const [editId, setEditId] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handlefetch = async () => {
    const res = await axios.get("http://localhost:5000/api/question");
    console.log(res.data.data);
    setData(res.data.data);
    const res1 = await axios.get("http://localhost:5000/api/subject");
    console.log(res1.data.data);
    setSubjects(res1.data.data);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (isEditing) {
        await axios.put(
          `http://localhost:5000/api/question/${editId}`,
          formData
        );
        alert("Question updated successfully");
        setIsEditing(false);
        setEditId(null);
      } else {
        await axios.post("http://localhost:5000/api/question", formData);
        alert("Question added successfully");
      }
      handlefetch();
    } catch (err) {
      console.error("Submit error:", err);
      alert("Something went wrong");
    }

    setFormData({
      question: "",

      optionA: "",
      optionB: "",
      optionC: "",
      optionD: "",
      correctAnswer: "",
      subject: "",
    });
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/question/${id}`);
      alert("Question Deleted");
      handlefetch();
    } catch (err) {
      alert("Not deleted successfully");
    }
  };

 const handleEdit = (question) => {
  setFormData({
    question: question.question,
    optionA: question.optionA,
    optionB: question.optionB,
    optionC: question.optionC,
    optionD: question.optionD,
    correctAnswer: question.correctAnswer,
    subject: question.subject?._id || question.subject // 💡 FIX
  });
  setIsEditing(true);
  setEditId(question._id);
};


  useEffect(() => {
    handlefetch();
  }, []);

  return (
    <div className="question-form-container">
      <h2 className="form-title">
        {isEditing ? "Edit Question" : "Add a Question"}
      </h2>
      <form className="question-form" onSubmit={handleSubmit}>
        <label htmlFor="question">Question</label>
        <textarea
          id="question"
          rows="4"
          placeholder="Enter your question here..."
          name="question"
          value={formData.question}
          onChange={handleChange}
          required
        ></textarea>

        <div className="option-row">
          <div className="option-item">
            <label htmlFor="option1">Option 1</label>
            <input
              id="option1"
              type="text"
              placeholder="Enter option 1"
              name="optionA"
              value={formData.optionA}
              onChange={handleChange}
              required
            />
          </div>
          <div className="option-item">
            <label htmlFor="option2">Option 2</label>
            <input
              id="option2"
              type="text"
              placeholder="Enter option 2"
              name="optionB"
              value={formData.optionB}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        <div className="option-row">
          <div className="option-item">
            <label htmlFor="option3">Option 3</label>
            <input
              id="option3"
              type="text"
              placeholder="Enter option 3"
              name="optionC"
              value={formData.optionC}
              onChange={handleChange}
              required
            />
          </div>
          <div className="option-item">
            <label htmlFor="option4">Option 4</label>
            <input
              id="option4"
              type="text"
              placeholder="Enter option 4"
              name="optionD"
              value={formData.optionD}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        <div className="option-row">
          <div className="option-item">
            <label htmlFor="correctAnswer">Correct Answer</label>
            <input
              id="correctAnswer"
              type="text"
              placeholder="Enter correct answer"
              name="correctAnswer"
              value={formData.correctAnswer}
              onChange={handleChange}
              required
            />
          </div>

          <select
            name="subject"
            value={formData.subject}
            onChange={handleChange}
            required
          >
            <option value="">Select Subject</option>
            {subjects.map((sub) => (
              <option key={sub._id} value={sub._id}>
                {sub.name}
              </option>
            ))}
          </select>
        </div>
        <button className="btn-sub" type="submit">
            {isEditing ? "Update" : "Submit"}
          </button>
      </form>

      <table className="custom-table">
        <thead>
          <tr>
            <th>S.No</th>
            <th>Question</th>
            <th>Subject</th>
            <th>Option A</th>
            <th>Option B</th>
            <th>Option C</th>
            <th>Option D</th>
            <th>Correct Answer</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {data.map((q, index) => (
            <tr key={index}>
              <td>{index + 1}</td>
              <td>{q.question}</td>
              <td>{q.subject?.name}</td>
              <td>{q.optionA}</td>
              <td>{q.optionB}</td>
              <td>{q.optionC}</td>
              <td>{q.optionD}</td>
              <td>{q.correctAnswer}</td>
              <td>
                <div className="btn-box">
                  <button
                  className="delete-btn"
                  onClick={() => handleDelete(q._id)}
                >
                  Delete
                </button>
                <button className="edit-btn" onClick={() => handleEdit(q)}>
                  Edit
                </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default QuestionBank;
