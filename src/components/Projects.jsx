import React from "react";
import skillswapImg from "../assets/Screenshot 2025-04-06 215014.png";
import goalmateImg from "../assets/Screenshot 2025-08-21 192806.png";
import verifyitImg from "../assets/verifyit.jpg";
import gestureplayImg from "../assets/handgesture.jpg";
// import Footer from './Footer' // ← keep Footer only in App.jsx to avoid duplicates

// Project Data
export const project = [
  {
    title: "SkillSwap",
    description:
      "SkillSwap is an AI-Driven Peer-to-Peer Skill Exchange App that enables individuals to share and learn skills seamlessly with intelligent matchmaking.",
    image: skillswapImg,
    git: "https://github.com/snehitha2004/SkillSwap",
    technologies: ["React", "Node.js", "AI"],
  },
  {
    title: "GoalMate",
    description:
      "GoalMate is a productivity-driven platform that helps users track goals, collaborate, and achieve milestones efficiently.",
    image: goalmateImg,
    git: "https://github.com/snehitha2004/goalmate",
    technologies: ["React", "TailwindCSS"],
  },
  {
    title: "Verifyit",
    description:
      "Verifyit is a dynamic web application I crafted using React and Node JS. It ensures easy recognition of vehicle-related documents like licenses, RC, insurance, and more.",
    image: verifyitImg,
    git: "https://github.com/snehitha2004/verifyit",
    technologies: ["JavaScript", "React", "Node.js"],
  },
  {
    title: "Gesture Play",
    description:
      "Gesture Play is an AI-Based Hand Gesture Controlled Gaming System that lets users play games with simple hand gestures.",
    image: gestureplayImg,
    git: "https://github.com/snehitha2004/HAND_GESTUREPLAY",
    technologies: ["Python", "AI", "OpenCV"],
  },
];

const ProjectCard = ({ image, title, description, git, technologies }) => {
  return (
    <div
      className="w-full sm:w-[340px] md:w-[380px] lg:w-[400px] bg-gray-900 border border-neutral-100 rounded-lg shadow
                 hover:scale-105 transition-transform duration-300 ease-in-out h-[550px] flex flex-col justify-between"
      role="article"
      aria-label={title}
    >
      <a href={git} target="_blank" rel="noopener noreferrer" aria-label={`${title} GitHub`}>
        <img className="w-full rounded-t-lg h-56 object-cover" src={image} alt={title} />
      </a>

      <div className="p-5 flex-1">
        <a href={git} target="_blank" rel="noopener noreferrer" aria-label={`${title} GitHub`}>
          <h5 className="text-2xl font-bold tracking-tight text-white bg-clip-text text-transparent bg-gradient-to-r from-yellow-200 to-pink-500">
            {title}
          </h5>
        </a>
        <p className="font-normal text-base text-gray-300 mt-2">{description}</p>
      </div>

      <div className="m-5 flex justify-between items-center">
        <div className="flex flex-wrap gap-2">
          {technologies.map((tag, index) => (
            <p key={`${index}-${tag}`} className="text-[14px] text-blue-500">
              #{tag}
            </p>
          ))}
        </div>
        <a
          href={git}
          target="_blank"
          rel="noopener noreferrer"
          className="text-red-300 border border-gray-200 rounded-lg shadow px-3 py-1 hover:text-green-500 duration-300"
        >
          GitHub
        </a>
      </div>
    </div>
  );
};

const Projects = () => {
  return (
    <div id="projects" className="bg-black min-h-screen pt-24">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Heading */}
        <h2 className="text-4xl font-bold text-center text-white py-10">My Projects</h2>

        {/* Project Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-10 justify-items-center pb-16">
          {project.map((item, index) => (
            <ProjectCard
              key={index}
              image={item.image}
              title={item.title}
              description={item.description}
              git={item.git}
              technologies={item.technologies}
            />
          ))}
        </div>
      </div>

      {/* <Footer />  ← keep Footer in App.jsx (recommended) */}
    </div>
  );
};

export default Projects;
