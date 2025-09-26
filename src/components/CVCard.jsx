function CVCard({ data }) {
  return (
    <main className="cv-card">
      <section className="about">
        <h2>Tentang Saya</h2>
        <p>{data.about}</p>
      </section>

      <section className="skills">
        <h2>Keterampilan</h2>
        <ul>
          {data.skills.map((skill, index) => (
            <li key={index}>{skill}</li>
          ))}
        </ul>
      </section>

      <section className="experience">
        <h2>Pengalaman</h2>
        {data.experience.map((exp, index) => (
          <div key={index} className="experience-item">
            <h3>{exp.role}</h3>
            <p>
              {exp.company} | {exp.year}
            </p>
          </div>
        ))}
      </section>
    </main>
  );
}

export default CVCard;
