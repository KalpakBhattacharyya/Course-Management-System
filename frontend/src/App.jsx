import { useState, useEffect } from 'react'
import axios from 'axios'
import './App.css'

const API_URL = 'http://localhost:5000/api/courses';

function App() {
  const [courses, setCourses] = useState([]);
  const [formData, setFormData] = useState({
    courseCode: '',
    courseName: '',
    category: '',
    duration: ''
  });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {fetchCourses();}, []);

  const fetchCourses = async () => {
    try{
      const response = await axios.get(API_URL);
      setCourses(response.data);
    }
    catch (error){
      console.error("Error fetching data", error);  
    }
  };

  const handleChange = (e) => {
    setFormData({...formData, [e.target.name]: e.target.value});
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if(isNaN(formData.duration)){
      alert("Duration must be a number");
      return;
    }
    try{
      if(editingId){
        await axios.put(`${API_URL}/${editingId}`, formData);
        setEditingId(null);
      } else {
        await axios.post(API_URL, formData);
      }
      setFormData({
        courseCode: '',
        courseName: '',
        category: '',
        duration: ''
      });
      fetchCourses();
    } catch (error){
      alert(error.response?.data?.message || "Error saving course");
    }
  };

  const handleDelete = async (id) => {
    if(!window.confirm("Are you sure")) return;
    try{
      console.log("Deleting ID:", id);
      const response = await axios.delete(`${API_URL}/${id}`);
      console.log("Delete success:", response.data);
      setCourses((prevCourses) => prevCourses.filter((course) => course._id !== id));
    } catch (error) {
      // DETAILED ERROR LOGGING
      console.error("Full Error Object:", error);
      
      if (error.response) {
        // The request was made and the server responded with a status code
        // that falls out of the range of 2xx
        alert(`Server Error: ${error.response.status} - ${error.response.data.message || error.message}`);
      } else if (error.request) {
        // The request was made but no response was received
        alert("Network Error: No response received from server.");
      } else {
        // Something happened in setting up the request that triggered an Error
        alert(`Request Error: ${error.message}`);
      }
    }
  };

  const handleEdit = (course) => {
    setEditingId(course._id);
    setFormData({
      courseCode: course.courseCode,
      courseName: course.courseName,
      category: course.category,
      duration: course.duration
    });
  };

  return (
    <div className="container">
      <h1>Online Course Management System</h1>

      <div className="form-container">
        <h2>{editingId ? 'Update Course' : 'Add New Course'}</h2>
        <form onSubmit={handleSubmit}>
          <input name='courseCode' placeholder='Course Code' value={formData.courseCode} onChange={handleChange} required />
          <input name='courseName' placeholder='Course Name' value={formData.courseName} onChange={handleChange} required />
          <input name='category' placeholder='Category' value={formData.category} onChange={handleChange} required />
          <input name='duration' placeholder='Duration (hours)' type='number' value={formData.duration} onChange={handleChange} required />
          <button type='submit'>{editingId ? 'Update Course' : 'Add Course'}</button>
        </form>
      </div>

      <div className='list-container'>
        <h2>Available Courses</h2>
        <table>
          <thead>
            <tr>
              <th>Code</th>
              <th>Name</th>
              <th>Category</th>
              <th>Duration (hours)</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {courses.length>0 ? (courses.map((course) => (
              <tr key={course._id}>
                <td>{course.courseCode}</td>
                <td>{course.courseName}</td>
                <td>{course.category}</td>
                <td>{course.duration}</td>
                <td><button onClick={() => handleEdit(course)}>Edit</button>
                    <button onClick={() => handleDelete(course._id)} style={{marginLeft: '10px', backgroundColor: 'Red'}}>Delete</button>
                </td>
              </tr>
            ))
            ) : (
              <tr><td colSpan="5">No courses found</td></tr>
            )
            }
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default App
