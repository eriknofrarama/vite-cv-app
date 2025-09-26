function CVHeader({ name, title }) {
  return (
    <header className="cv-header">
      <h1>{name}</h1>
      <h3>{title}</h3>
    </header>
  );
}

export default CVHeader;
