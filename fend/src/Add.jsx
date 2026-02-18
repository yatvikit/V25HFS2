import { useState } from "react"
import axios from "axios"
import { useNavigate } from "react-router-dom"

const Add = () => {
  let [data,setData]=useState({"_id":"","name":"","phno":"","gen":"","dob":"","place":""})
  let [msg,setMsg]=useState("")
  let navigate=useNavigate()
  let fun=(e)=>{
    setData({...data,[e.target.name]:e.target.value})

  }
  let add=()=>{
    axios.post("http://localhost:5000/add",data).then((res)=>{
      setMsg(res.data.msg)
      if(res.data.msg=="data added")
      {
        navigate("/")
       // setData({"_id":"","name":"","phno":"","gen":"","dob":"","place":""})
      }

    })
  }
  return (
    <div className='form'>
      <h2 style={{"color":"red"}}>{msg}</h2>
      <input type="text" placeholder="Enter name" name="name" value={data.name} onChange={fun}/>
      <input type="text" placeholder="Enter phno" name="phno" value={data.phno} onChange={fun}/>
      <input type="text" placeholder="Enter email" name="_id" value={data._id} onChange={fun}/>
      <input type="date" name="dob" value={data.dob} onChange={fun}/>
      <select name="place" onChange={fun} value={data.place}>
        <option value="" disabled>---select place----</option>
        <option value="hyd">HYD</option>
        <option value="tpt">TPT</option>
        <option value="pun">PUN</option>
       </select>
       <div>
        <input type="radio" value="male" onChange={fun} name="gen"checked={data.gen=='male'}/>male
         <input type="radio" value="female" onChange={fun} name="gen"checked={data.gen=='female'}/>female

       </div>
       <button onClick={add}>ADD</button>
    </div>
  )
}

export default Add