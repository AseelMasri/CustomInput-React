import { useState } from "react";
import CustomInput from "./shared/CustomInput";
import CustomButton from "./shared/CustomButton";
import Swal from "sweetalert2";

function AddUser(props) {
  const [name, setName]   = useState("");
  const [email, setEmail] = useState("");
  const [age, setAge]     = useState("");
  const [status, setStatus] = useState("active");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!age || Number(age) <= 0) {
      Swal.fire({
        icon: "error",
        title: "خطأ في العمر",
        text: "العمر يجب أن يكون أكبر من الصفر",
      });
      return;
    }

    const lastId = props.users.length ? props.users[props.users.length - 1].id : 0;
    const today = new Date().toISOString().split("T")[0];

    const newUser = {
      id: lastId + 1,
      name,
      email,
      age: Number(age),
      status,
      joinDate: today
    };

    props.setUsers([...props.users, newUser]);

    setName("");
    setEmail("");
    setAge("");
    setStatus("active");

    Swal.fire({
      icon: "success",
      title: "تمت الإضافة",
      text: `${name}تم إضافة `,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="mb-4">
  <CustomInput
    id="userName"
    name="name"
    label="Name"
    type="text"
    value={name}
    onChange={e => setName(e.target.value)}
    required
  />

  <CustomInput
    id="userEmail"
    name="email"
    label="Email"
    type="email"
    value={email}
    onChange={e => setEmail(e.target.value)}
    required
  />

  <CustomInput
    id="userAge"
    name="age"
    label="Age"
    type="number"
    value={age}
    onChange={e => setAge(e.target.value)}
    required
  />

  <div className="my-2">
    <label className="form-label">Status</label>
    <div>
      <input
        type="radio"
        id="statusActive"
        name="status"
        value="active"
        checked={status === "active"}
        onChange={e => setStatus(e.target.value)}
        required
      />
      <label htmlFor="statusActive"> Active </label>

      <input
        type="radio"
        id="statusBlocked"
        name="status"
        value="blocked"
        checked={status === "blocked"}
        onChange={e => setStatus(e.target.value)}
      />
      <label htmlFor="statusBlocked"> Blocked </label>
    </div>
  </div>

  <CustomButton text="Submit" type="primary" />
</form>

  );
}

export default AddUser;
