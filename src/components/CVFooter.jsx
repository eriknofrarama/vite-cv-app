import React from "react";

function CVFooter({ email, phone }) {
  return (
    <footer className="cv-footer">
      <p>📧 {email}</p>
      <p>📱 {phone}</p>
    </footer>
  );
}

export default CVFooter;
