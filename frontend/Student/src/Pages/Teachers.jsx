 import {useState,} from 'react';
 import './Teacher.css'

 function Teachers ()  {
 const [showForm, setShowForm] = useState(false);
 const [formData, setFormData] = useState({
       img: '',
        Name: '',
        Email: '',
        Phone: '',
        Subject: '',
    });
       
     const handleChange= (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        })
    } 

    const handlesubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await fetch("http://localhost:5000/api/students/Teacher", {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },

                body: JSON.stringify(formData) }
            );

            const result = await response.json();

            if(!response.ok) {
                throw new Error(result.message || "Teacher information not saved")
            }

        } catch (error) {
            console.error("Error submitting form:", error);
        }
    }

    return (
        <div className="teacher-container">
            <h1>Teachers</h1>
            <button  className="add-teacher-btn" onClick={() => setShowForm(!showForm)}>
                {showForm ? 'Hide Form' : 'Add Teacher'}
            </button>
   


    {showForm && (
        <form  className="teacher-form" onSubmit={handlesubmit}>
              <input
                        type="text"
                        name="img"
                        placeholder="Upload Image"
                        value={formData.img}
                        onChange={handleChange}
                    />
                      <input
                        type="text"
                        name="Name"
                        placeholder="Enter Name"
                        value={formData.Name}
                        onChange={handleChange}
                     required />

                      <input
                        type="text"
                        name="Subject"
                        placeholder="Enter Subject"
                        value={formData.Subject}
                        onChange={handleChange}
                    />
                      <input
                        type="text"
                        name="Phone"
                        placeholder="Enter Phone"
                        value={formData.Phone}
                        onChange={handleChange}
                    />
                      <input
                        type="text"
                        name="Email"
                        placeholder="Enter Email"
                        value={formData.Email}
                        onChange={handleChange}
                    />
        
            <button className="submit-btn" type="submit">Submit</button>
        </form>
    )}

         </div>
    );
 }
    



 export default Teachers;