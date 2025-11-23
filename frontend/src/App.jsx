import React, { useState } from 'react';
import axios from 'axios';
import './App.css';

const App = () => {
     const [mode, setMode] = useState('Register'); // Register or Login
     const [student, setStudent] = useState({
          rollNo: '',
          name: '',
          class: '',
          marks: ''
     });

     const [data, setData] = useState(null); // To store fetched data

     // When user types in input boxes
     const handleChange = (e) => {
          const { name, value } = e.target;
          setStudent({ ...student, [name]: value });
     };

     // ✅ Register a student
     const registerStudent = async () => {
          if (!student.rollNo || !student.name || !student.class || !student.marks) {
               alert("Please fill all details");
               return;
          }

          try {
               await axios.post("http://localhost:5000/api/students", student);
               alert("✅ Registered successfully!");
               setStudent({ rollNo: '', name: '', class: '', marks: '' });
          } catch (err) {
               alert("❌ Error while registering");
               console.log(err);
          }
     };

     // ✅ Login by roll number
     const loginStudent = async () => {
          if (!student.rollNo) {
               alert("Please enter Roll No");
               return;
          }

          try {
               const res = await axios.get(`http://localhost:5000/api/students/${student.rollNo}`);
               setData(res.data); // store data to show in another window
          } catch (err) {
               alert("⚠️ Student not found");
               console.log(err);
          }
     };

     // ✅ Go back to main form
     const goBack = () => {
          setData(null);
          setStudent({ rollNo: '', name: '', class: '', marks: '' });
          setMode('Register');
     };

     // ✅ If data found, show it on another window
     if (data) {
          return (
               <div className="container">
                    <h2>🎓 Student Details</h2>
                    <p><b>Roll No:</b> {data.rollNo}</p>
                    <p><b>Name:</b> {data.name}</p>
                    <p><b>Class:</b> {data.class}</p>
                    <p><b>Marks:</b> {data.marks}</p>
                    <button className="submit unique" onClick={goBack}> Back </button>
               </div>
          );
     }

     return (
          <div className="container">
               <div className="heading">
                    <div className="text">{mode}</div>
                    <div className="underline"></div>
               </div>

               <div className="inputs">
                    {/* Roll No is common */}
                    <div className="input">
                         <input
                              type="number"
                              placeholder="Roll No"
                              name="rollNo"
                              value={student.rollNo}
                              onChange={handleChange}
                         />
                    </div>

                    {/* Other fields only for Register */}
                    {mode === "Register" && (
                         <>
                              <div className="input">
                                   <input
                                        type="text"
                                        placeholder="Name"
                                        name="name"
                                        value={student.name}
                                        onChange={handleChange}
                                   />
                              </div>
                              <div className="input">
                                   <input
                                        type="text"
                                        placeholder="Class"
                                        name="class"
                                        value={student.class}
                                        onChange={handleChange}
                                   />
                              </div>
                              <div className="input">
                                   <input
                                        type="text"
                                        placeholder="Marks"
                                        name="marks"
                                        value={student.marks}
                                        onChange={handleChange}
                                   />
                              </div>
                         </>
                    )}
               </div>

               <div className="submit-container">
                    {mode === "Register" ? (
                         <>
                              <div className="submit" onClick={registerStudent}>Register</div>
                              <div className="submit grey" onClick={() => setMode("Login")}>Go to Login</div>
                         </>
                    ) : (
                         <>
                              <div className="submit" onClick={loginStudent}>Login</div>
                              <div className="submit grey" onClick={() => setMode("Register")}>Back to Register</div>
                         </>
                    )}
               </div>
          </div>
     );
};

export default App;
