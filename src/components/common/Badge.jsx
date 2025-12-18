import React from "react";
import "./Common.css";

function Badge({ children, tone = "info" }) {
  return <span className={`badge badge--${tone}`}>{children}</span>;
}

export default Badge;
