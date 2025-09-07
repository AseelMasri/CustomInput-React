function CustomButton(props) {
  return (
    <button
      className={`btn btn-outline-${props.type} btn-lg rounded-pill shadow`}
      type="submit"
      onClick={props.onClick}
    >
      {props.text}
    </button>
  );
}
export default CustomButton;
