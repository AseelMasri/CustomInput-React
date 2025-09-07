import CustomButton from "./shared/CustomButton";

function User(props) {
  return (
    <div className="user border p-3 mb-3">
      <h2>{props.name} ({props.status})</h2>
      <h4>{props.email}</h4>
      <p>Age: {props.age}</p>
      
      <div className="d-flex gap-2">
        <CustomButton 
          text="Details" 
          type="secondary" 
          onClick={() => props.onDetails(props.id)} 
        />
        <CustomButton 
          text="Delete" 
          type="danger" 
          onClick={() => props.onDelete(props.id)} 
        />
      </div>
    </div>
  );
}

export default User;
