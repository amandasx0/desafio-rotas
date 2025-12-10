import "./button.scss";

const Button = ({ children, variant = "contained", onClick }) => {
  return (
    <button
      className={`Button ${variant}`} 
      onClick={onClick}
      type="button"
    >
      {children}
    </button>
  );
};

export default Button;