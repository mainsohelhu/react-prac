import React, { useEffect, useEffectEvent, useState } from "react";
import "./App.css";

const App = () => {
  //   const [count, setcount] = useState(0);

  //       useEffect(()=>{
  //             alert("this will render everytime")
  //       })

  //  useEffect(()=>{
  //       alert("app render once")

  //  },[])

  const [users, setUsers] = useState([]);
  const [name,setName] = useState("")
  const [id,setID] = useState("")

  async function insertData() {
    const response = await fetch("http://localhost:3000/employeedb",{
      method : "post",
       headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      name: name,
      id : id
    })
    });
    if (response.ok) {
      setName("")
      setID("")
      getData()
    }
  }

  async function getData() {
    try {
      const response = await fetch("http://localhost:3000/employeedb");
      const data = await response.json();
      setUsers(data);
    } catch (error) {
      console.log(error);
    }
  }
  useEffect(() => {
    getData();
  }, []);

  async function delUser(id) {
    const response = await fetch(`http://localhost:3000/employeedb/${id}`, {
      method: "DELETE",
    });
    if (response.ok) {
      getData();
    }
  }

  return (
    <>
      {/* <h1>hello world</h1>
      <button
        onClick={() => {
          setcount(count + 1);
        }}
      >
        {count}
      </button> */}
      <table border={1}>
        <thead>
          <tr>
            <th>Id</th>
            <th>Name</th>
            <th>Delete</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user.id}>
              <td>{user.id}</td>
              <td>{user.name}</td>
              <button onClick={() => delUser(user.id)}>Del</button>
            </tr>
          ))}
        </tbody>
      </table>
      <input type="text" value={name} onChange={(e)=> setName(e.target.value)} />
      <button onClick={insertData}>click to add</button>
      <input type="text" value={id} onChange={(e)=> setID(e.target.value)} />
      <button onClick={insertData}>click to add</button>
    </>
  );
};

export default App;
