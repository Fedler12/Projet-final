import React from 'react';
import { teamMembers } from '../data/teamData';
import StudentCard from '../components/StudentCard';

const Equipes = () => {
  return (
    <main className="page-container">
      <h1 className="center-text">Notre Équipe</h1>
      <div className="members-grid">
        {teamMembers.map((student) => (
          <StudentCard key={student.id} student={student} />
        ))}
      </div>
    </main>
  );
};

export default Equipes;