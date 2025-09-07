function CustomInput(props) {
  return (
    <div className="mb-2">
      <label htmlFor={props.id} className="form-label">
        {props.label}
      </label>
      <input
        id={props.id}          
        name={props.name}     
        type={props.type || "text"}
        className="form-control"
        value={props.value}
        onChange={props.onChange}
        required={props.required}
      />
    </div>
  );
}
export default CustomInput;
