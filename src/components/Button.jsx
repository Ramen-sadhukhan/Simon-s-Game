function Button({ color, flash, userFlash, handleClick }) {
  return (
    <div
      className={`btn ${color} ${flash ? "flash" : ""} ${
        userFlash ? "userflash" : ""
      }`}
      onClick={() => handleClick(color)}
    ></div>
  );
}

export default Button;