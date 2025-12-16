import React from 'react';
import './Team.css'; // Import the CSS for styling
import Footer from '../../components/Footer';

const teamMembers = [
  {
    name: 'Jane Doe',
    role: 'CEO',
    image: '../assets/images/travis.jpg', // Replace with your team member image URL
    description: 'Jane is the visionary behind Too Ease, ensuring our mission and values are upheld in every aspect of the business.'
  },
  {
    name: 'John Smith',
    role: 'CTO',
    image: '../assets/images/travis.jpg', // Replace with your team member image URL
    description: 'John oversees all technological advancements and innovations at Too Ease, ensuring our platform remains cutting-edge.'
  },
  {
    name: 'Emily Johnson',
    role: 'Marketing Manager',
    image: '../assets/images/travis.jpg', // Replace with your team member image URL
    description: 'Emily leads our marketing strategies, driving brand awareness and connecting with our customers through effective campaigns.'
  },
  
];

const Team = () => {
  return (
    <div className="team-container">
      <div className="team-content">
        <div className="team-logo">
          <img src="../assets/images/logo.png" alt="Too Ease Logo" />
        </div>
        <h1>Meet Our Team</h1>
        <p>At Too Ease, our team is our greatest asset. Meet the dedicated professionals who drive our mission forward and make our vision a reality.</p>
        
        <div className="team-boxes">
          {teamMembers.map((member, index) => (
            <div className="box" key={index}>
              <img src={member.image} alt={member.name} className="team-member-image" />
              <h2>{member.name}</h2>
              <h3>{member.role}</h3>
              <p>{member.description}</p>
            </div>
          ))}
        </div>
      </div>
      <Footer/>
    </div>
  );
};

export default Team;
