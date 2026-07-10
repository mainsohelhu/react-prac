import React, { useEffect,useState } from 'react'
import "./App.css"

const App = () => {
  const [users,setUsers]=useState([]); 

  const getUsers= async()=>{
    const response = await fetch("http://localhost:3000/employeedb")
    const data =  await response.json()
    setUsers(data)
    console.log(data)
  }
  useEffect(()=>{
    getUsers()
  },[])

  const addUsser = async(temp)=> {
    const response = await fetch("http://localhost:3000/employeedb",
      {
        method : "POST",
        headers : {"content-type": "application/json"},
        body : JSON.stringify(temp)
      }
    )
    const data = await response.json()
    
  }
  function addNewUser(e) {
    e.preventDefault()
    let value = e.target.name.value
    addUsser({name: value})
  }
  return (
    <>
    {users.map(user=> 
      <div className="card">
        <h3>{user.id}</h3>
        <h2>{user.name}</h2>

      </div>
    )}

    <form onSubmit={addNewUser} >
      <input type="text" name="name" className="border" />
      <button type="submit">click to add</button>
    </form>
    </>
  )
}

export default App
