import { useEffect, useState } from "react"
import api from "./api/axios"
import axios from "axios"

function App() {
   const [studentsData , setStudentsData] = useState([])
   const [formData , setFormData] = useState({
    name:'',
    email:'',
    course:''
   })
  const [errors , setErrors ] = useState({})

    useEffect(()=>{
        fetchData()
    },[])

  const fetchData = async()=>{
    //  const response = await axios.get("http://localhost:3001/students")
     const response = await api.get("/students")
     const data = await response.data
     setStudentsData(data)
  }
//  console.log(studentsData);

const validateForm =()=>{
    const newError = {}
    if(formData.name.trim() === ""){
       newError.name = "name is required"
    }else if(formData.name.length < 3){
      newError.name = "name must be 3 and above char"
    }
    if(formData.email.trim() === "" ){
      newError.email = "email is required"
    }
    if(formData.course.trim() === ""){
      newError.course = "course is required"
    }
    setErrors(newError)

   return Object.keys(newError).length === 0 
}

// console.log(validateForm());

 
 const deleteStudent = async(id)=>{
    const is_confirmed = window.confirm("Are you sure  ?")
    if(is_confirmed){
      await api.delete(`/students/${id}`)
      fetchData()
   
    }
    
 }
 
 const handleChange =(e)=>{
  const {name , value } = e.target 
  setFormData({...formData , [name]:value})
 }
//  console.log(formData);



const handleSubmit = async(e)=>{
  e.preventDefault()
  if(validateForm()){
     await api.post('/students' , formData)
        alert("New student created!")
     fetchData()
  }
   
   setFormData({
    name:'',
    email:'',
    course:''
   })
}
 



  return (
    <>
     <h1>Create new Student</h1>
     <form  onSubmit={handleSubmit}>
        {/* name  */}
        <input 
        type="text"
        placeholder="Enter your name"
        name="name"
        value={formData.name}
        onChange={handleChange}
        />
        <p>{errors.name}</p>

        {/* email  */}
        <input 
          type="email" 
          placeholder="Enter your email"
          name="email"
          value={formData.email}
          onChange={handleChange}

          /> 
           <p>{errors.email}</p>

          {/* course  */}
        <input 
          type="text" 
          placeholder="Enter your course"
          name="course"
          value={formData.course}
          onChange={handleChange}
        
          /> 
          <p>{errors.course}</p>
      
      <button type="submit">create</button>


     </form>
    


  <hr />
    <h1>Students Lists</h1> <hr />

    <ul>
      { studentsData.map((item)=>(
        <li key={item.id} >
            <p>Id : {item.id}</p>
            <p>Name : {item.name}</p>
            <p>Email : {item.email}</p>
            <p>Course : {item.course}</p>

            <button onClick={()=>deleteStudent(item.id)}>Delete</button>
            <button>Edit</button>
            <hr />
        </li>
      ))}
    </ul>
  
    </>
  )
}

export default App






