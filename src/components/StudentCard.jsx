import React from 'react';

const StudentCard = ({ student }) => {
  return (
    <article className="student-card">
      <img
        src={student.photo}
        alt={`${student.prenom} ${student.nom}`}
        className="student-photo"
      />
      <h3>{student.prenom} {student.nom}</h3>
      <span className="github-username">@{student.githubUsername}</span>
     
      <h4>Parcours</h4>
      <p>{student.parcours}</p>

      <h4>Compétences</h4>
      <div className="skills-container">
        {student.competences.map((skill, index) => (
          <span key={index} className="skill-tag">{skill}</span>
        ))}
      </div>

      <a
        href={student.github}
        target="_blank"
        rel="noopener noreferrer"
        className="github-btn"
      >
        Voir Profil GitHub
      </a>
    </article>
  );
};

export default StudentCard;