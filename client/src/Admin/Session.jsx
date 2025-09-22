import React, { useState, useEffect } from "react";
import axios from "axios";
import "../style/Session.css";

const Session = () => {
  const [form, setForm] = useState({
    name: "",
    description: "",
  });

  // handle change function
  const [data, setData] = useState([]);

  const handleChange = (e) => {
    // console.log(e.target.value);
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    // console.log(form);
  };
  //handle submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editForm) {
        const res = await axios.put(`http://localhost:5000/api/session/${id.id}`, form);
        if (res) {
          alert("Session Updated Successfully");
           handlefetch();
        }
       
      
      } else {
        const res = await axios.post("http://localhost:5000/api/session", form);
        if (res) {
          alert("Session Added Successfully");
        }
        handlefetch();
      }
    } catch (er) {
      
      alert("sorry try again later");
    }
  };
  
  //fetch data api
  const handlefetch = async () => {
    const res = await axios.get("http://localhost:5000/api/session");
    setData(res.data.data);
  };
  //handledelete Logic

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/session/${id}`);
      alert("Session Deleted");
      handlefetch();
    } catch (err) {
      alert(" not Deleted Successfully");
    }
  };
  //handle delete end

  //handle edit
  const [editForm, setEditForm] = useState(null);
  const [id,setId]=useState({
    id:'',
  })
  const handleEdit = async (item) => {
    setForm({
      name: item.name,
      description: item.description
    })
    setId({
      id:item._id
    })
    setEditForm(true);
    console.log(form);
  };

  useEffect(() => {
    handlefetch();
  }, []);
  return (
    <div className="container-box">
      <form method="Post" onSubmit={handleSubmit}>
        <div className="form-container">
          <h2 className="form-title">Add Session</h2>

          <div className="form-group-s mb-3">
            <input
              type="text"
              className="input-field"
              placeholder="Session Name"
              name="name"
              value={form.name}
              onChange={handleChange}
            />
          </div>

          <div className="form-group-s mb-3">
            <textarea
              className="input-field"
              placeholder="Description"
              name="description"
              value={form.description}
              onChange={handleChange}
            ></textarea>
          </div>

          {/* <div className="form-group-s mb-3">
        <input type="date" className="input-field" />
      </div>

      <div className="form-group-s mb-3">
        <input type="date" className="input-field" />
      </div> */}

          <button className="submit-button">Add Session</button>
        </div>
      </form>

      <table className="custom-table"  >
        <thead>
          <tr >
            <th>S.No</th>
            <th>Name</th>
            <th>Description</th>
            <th>Date</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody >
          {data.map((item, i) => (
            <tr key={item._id}>
              <td>{i + 1}</td>
              <td>{item.name}</td>
              <td>{item.description}</td>
              <td>{item.createdAt}</td>

              <td  style={{display:"flex" ,gap:"20px"}}>
                <button
                  className="delete-btn"
                  onClick={() => handleDelete(item._id)}
                >
                  Delete
                </button>

                <button className="delete-btn" onClick={() => handleEdit(item)} >
                  Edit
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Session;
