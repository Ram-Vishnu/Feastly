import React from "react";
import "./Common.css";

function Input({ label, ...rest }) {
  return (
    <div className="input-field">
      {label && <label>{label}</label>}
      <input {...rest} />
    </div>
  );
}

export default Input;
