import React from "react";

const ProfileCard = ({ image, name, bio }) => {
  return (
    <section className="profile-card">
      <img src={image} alt={name} />
      <div className="profile-info">
        <h1>{name}</h1>
        <p>{bio}</p>
        <div className="profile-skills">
          <Skill skill="HTML" bgColor="orange" />
          <Skill skill="CSS" bgColor="blue" />
          <Skill skill="JavaScript" bgColor="yellow" />
          <Skill skill="Git" bgColor="grey" />
          <Skill skill="Github" bgColor="lightgrey" />
          <Skill skill="TailwindCSS" bgColor="lightblue" />
          <Skill skill="ReactJS" bgColor="skyblue" />
          <Skill skill="GSAP" bgColor="lightgreen" />
        </div>
      </div>
    </section>
  );
};

const Skill = ({ skill, bgColor }) => {
  return (
    <span className="skill" style={{ backgroundColor: bgColor }}>
      {skill}
    </span>
  );
};

export default ProfileCard;
