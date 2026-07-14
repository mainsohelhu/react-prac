import React, { useEffect, useState } from 'react'

function prac() {
  let [users, setUsers] = useState([])
  let [formData, setForData] = useState({
    name: ""
  })

  let [uformData, setUForData] = useState({
    name: "", id: ""
  })

  const getUsers = async () => {
    const response = await fetch("http://localhost:3000/employeedb");
    const data = await response.json();
    // console.log(data);
    setUsers(data)
  }

  useEffect(() => {
    getUsers()
  }, [])


  const addUser = async (temp) => {
    const response = await fetch("http://localhost:3000/employeedb",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(temp)
      });
    const data = await response.json();
    console.log("data => ", data);

    await getUsers();

  }


  function addNewUser(e) {
    e.preventDefault()
    // let value  = e.target.fname.value
    // // console.log({name: value});
    // setForData({name: value})

    addUser(formData)
    setForData({ name: "" })
  }

  const deleteUser = async (id) => {
    await fetch(http://localhost:3000/employeedb/${id},
      { method: "DELETE" }
    );

    await getUsers();
  }

  function updateUser(item) {
    console.log(item);
    setUForData(item)
  }

  let updateEditUser = async (e) => {
    e.preventDefault()
    // logic
    // let value = e.target.fname.value
    // let ee = e.target.fname.name
    // console.log(ee, value);
    const response = await fetch(http://localhost:3000/employeedb/${uformData.id},
      {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: uformData.name })
      });
    const data = await response.json();
    console.log("data ---> ", data);

    setUForData({ name: "", id: "" })
    await getUsers();
  }


  return (
    <div>
      <table border="1px">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {users.map((item) => {

            return <tr key={item.id}>
              <td> {item.id}</td>
              <td>{item.name}</td>
              <td>
                <button onClick={() => deleteUser(item.id)}>Delete</button>
                <button onClick={() => updateUser(item)}>Edit</button>
              </td>
            </tr>

          })}
        </tbody>
      </table>

      {/* {users.map((item) => {
        return <div key={item.id}>
          <p> ID: {item.id} Name: {item.name}</p>
        </div>
      })} */}

      <br />

      <h4>Add User</h4>
      <form onSubmit={addNewUser}>
        <input type="text" name="fname" value={formData.name} onChange={(e) => setForData({ ...formData, name: e.target.value })} />

        <button type='submit'>Add User</button>
      </form>


      <br />

      <h4>Update User</h4>
      <form onSubmit={updateEditUser}>
        <input type="text" name="fname" value={uformData.name} onChange={(e) => setUForData({ ...uformData, name: e.target.value })} />

        <button type='submit'>Update User</button>
      </form>
    </div>
  )
}

export default prac