import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";


const skillData = [
  {
    skill: "HTML+CSS",
    level: "advanced",
    color: "#2662EA"
  },
  {
    skill: "JavaScript",
    level: "advanced",
    color: "#EFD81D"
  },
  {
    skill: "Web Design",
    level: "advanced",
    color: "#C3DCAF"
  },
  {
    skill: "Git and GitHub",
    level: "intermediate",
    color: "#E84F33"
  },
  {
    skill: "React",
    level: "advanced",
    color: "#60DAFB"
  },
  {
    skill: "Svelte",
    level: "beginner",
    color: "#FF3B00"
  }
];


function App() {
  return (
    <div className="card">
      <Avatar />
      <div className="data">
        <Intro />
        {

        }
        <SkillList />
      </div>
    </div>
  )
}


function Avatar () {
  return <img className = "avatar" src="images/Nonso.jpg" alt= "Nonso"/>;

}


function Intro() {

  return (
    <div>
      <h1>Nwabuokei Prince</h1>
      <p>Full_stack web developer and teacher at Udemy. When not coding or preparing a course, I like to play board games, to cook (and eat), or to enjoy the Nigerian sun at the beach.</p>
    </div>
  );
}


function SkillList() {
  return (
      <ul className="skill-list">
        {skillData.map((skill) => (
          <Skill skillObj = {skill} key = {skill.name} level = {skill.level}/>
        ))}
      </ul>
  )
}


function Skill({skillObj, level}) {
  

  return (
    <li className="skill" style={{backgroundColor: skillObj.color}}>
      <span>{skillObj.skill}</span>
      <span>
        {level === "beginner" && "👶"}
        {level === "intermediate" && "👍"}
        {level === "advanced" && "💪"}
      </span>
    </li>
  );
}


const rootElement = document.getElementById("root");
const root = createRoot(rootElement);

root.render(
<StrictMode>
  <App />
</StrictMode>);


