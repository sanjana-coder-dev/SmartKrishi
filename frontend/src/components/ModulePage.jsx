
import React from "react";

export default function ModulePage({
  title,
  description,
  children
}) {
  return (
    <div className="module-page">
      <div className="module-heading">
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
      <section className="module-card">
        {children}
      </section>
    </div>
  );
}
