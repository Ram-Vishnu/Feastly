import React from "react";
import "./Common.css";

function Button({ children, variant = "primary", ...rest }) {
  const className =
    variant === "primary"
      ? "btn btn-primary-component"
      : "btn btn-secondary-component";

  return (
    <button className={className} {...rest}>
      {children}
    </button>
  );
}

export default Button;
