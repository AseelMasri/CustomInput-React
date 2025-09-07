import { useState } from "react";
import User from "./User";
import AddUser from "./AddUser";
import Swal from "sweetalert2";

function App() {
  const [users, setUsers] = useState([
    { id: 1, name: "aseel", email: "aseel@gmail.com", age: 24, status: "active", joinDate: "2025-09-01" },
    { id: 2, name: "asmaa", email: "asmaa@gmail.com", age: 22, status: "blocked", joinDate: "2025-09-02" },
  ]);

  const handleDelete = (id) => {
    setUsers(users.filter(u => u.id !== id));
  };

  const handleDetails = (id) => {
    const user = users.find(u => u.id === id);
    if (user) {
      Swal.fire({
        title: ` ${user.name}`,
        html: `
          <div style="text-align:left; font-size:16px; line-height:1.6;">
            <p><strong> Email:</strong> ${user.email}</p>
            <p><strong> Age:</strong> ${user.age}</p>
            <p><strong> Status:</strong> 
              <span style="color:${user.status === "active" ? "green" : "red"}; font-weight:bold;">
                ${user.status}
              </span>
            </p>
            <p><strong> Join Date:</strong> ${user.joinDate}</p>
            <hr/>
            <p style="font-size:14px; color:gray;"> User ID: ${user.id}</p>
          </div>
        `,
        icon: "info",
        width: 500,
        confirmButtonText: "Close",
        confirmButtonColor: "#3085d6",
      });
    }
  };

  return (
    <div className="container">
      <h1>Users</h1>
      <AddUser users={users} setUsers={setUsers} />

      {users.map(u => (
        <User
          key={u.id}
          id={u.id}
          name={u.name}
          email={u.email}
          age={u.age}
          status={u.status}
          joinDate={u.joinDate}
          onDelete={handleDelete}
          onDetails={handleDetails}
        />
      ))}
    </div>
  );
}

export default App;
