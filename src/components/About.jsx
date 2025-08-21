import React from 'react';
import '../App.css';
import { services } from '../constants';
import ButtonLink from './ButtonLink';
import Footer from './Footer';

// Skills array (removed Power BI and Google Cloud)
const skills = [
  "Java", "JavaScript", "HTML & CSS", "SQL",
  "MongoDB", "Python", "OpenCV", "Gemini AI",
  "Git", "VS Code"
];

// Service Card Component
const ServiceCard = ({ service }) => (
  <div className='sm:w-[250px] w-full'>
    <div className='w-full green-pink-gradient p-[1px] rounded-[20px]'>
      <div
        className='rounded-[20px] py-5 px-12 min-h-[280px] flex justify-evenly items-center flex-col'
        style={{ background: '#151030' }}>
        <img
          src={service.icon}
          alt='some_icon'
          className='w-16 h-16 object-contain'
        />
        <h3 className='text-white text-[20px] font-bold text-center'>
          {service.title}
        </h3>
      </div>
    </div>
  </div>
);

const About = () => {
  return (
    <div>
      <div className='bg-black h-full w-full text-white py-12 mt-8 overflow-x-hidden' id='about'>
        
        {/* Layout container */}
        <div className='flex flex-col sm:flex-row sm:justify-around gap-10 sm:px-16 px-4'>
          
          {/* LEFT SIDE: Intro & Overview */}
          <div className='flex-1'>
            <h2 className='text-4xl sm:text-5xl font-extrabold mt-2'>About Me</h2>
            
            <p className='mt-3 mb-6 text-[17px] max-w-3xl leading-[30px]'>
              Hello! I'm <span className="text-green-300 font-semibold">Snehitha Gorapalli</span>, a passionate Computer Science Engineering student 
              with a keen interest in creating innovative solutions using various programming languages and technologies.
            </p>

            <p className='mt-3 mb-6 text-[17px] max-w-3xl leading-[30px]'>
              Currently in my fourth year at <span className="text-green-300 font-semibold">Vignan's Institute of Engineering for Women</span> with a CGPA of 7.8, 
              I enjoy tackling complex problems and turning ideas into reality through elegant software solutions.
            </p>

            <p className='mt-3 mb-6 text-[17px] max-w-3xl leading-[30px]'>
              Beyond academics, I'm actively involved in community service as an <span className="text-green-300 font-semibold">NSS Volunteer</span> 
              and a <span className="text-green-300 font-semibold">Core Team Member of Google Developer Group</span>, 
              where I've helped organize events like "HackHers" and "Gen AI Study Jams".
            </p>

            {/* Resume Button */}
            <ButtonLink
              url='https://drive.google.com/file/d/152T-78nEZD1ldz56Zik_hoXma-u9QrcS/view'
              text='View Resume →'
              padding={`p-3`}
            />
          </div>

          {/* RIGHT SIDE: Skills & Education */}
          <div className='flex-1'>
            {/* Skills */}
            <h3 className='text-2xl font-bold mb-4'>Skills & Technologies</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {skills.map((skill, index) => (
                <span
                  key={index}
                  className="px-4 py-2 bg-[#151030] text-white rounded-xl border border-green-300 text-center text-sm font-medium hover:scale-105 duration-300"
                >
                  {skill}
                </span>
              ))}
            </div>

            {/* Education Section */}
            <div className="mt-10 bg-[#151030] p-6 rounded-2xl shadow-lg border border-green-300">
              <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
                🎓 Education
              </h3>
              
              <div className="mb-6">
                <h4 className="font-semibold text-lg">B.Tech Computer Science Engineering</h4>
                <p className="text-green-300">Vignan's Institute of Engineering for Women</p>
                <p className="text-gray-400 text-sm">2022 - 2026 &nbsp; | &nbsp; CGPA: 7.8</p>
              </div>

              <div>
                <h4 className="font-semibold text-lg">Intermediate (MPC)</h4>
                <p className="text-pink-400">Narayana Junior College</p>
                <p className="text-gray-400 text-sm">2020 - 2022 &nbsp; | &nbsp; 90.8%</p>
              </div>
            </div>
          </div>
        </div>
        {/* Certifications Section */}
<div className="mt-10 bg-[#151030] p-6 rounded-2xl shadow-lg border border-green-300">
  <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
    <span className="bg-gradient-to-r from-purple-500 to-pink-500 p-2 rounded-lg">📜</span>
    Certifications
  </h3>

  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
    <div className="flex items-center gap-2 p-3 rounded-lg bg-black/40">
      <span className="text-pink-400">•</span>
      <p>Java (NPTEL - IIT Kharagpur)</p>
    </div>

    <div className="flex items-center gap-2 p-3 rounded-lg bg-black/40">
      <span className="text-pink-400">•</span>
      <p>DBMS (NPTEL - IIT Kharagpur)</p>
    </div>

    <div className="flex items-center gap-2 p-3 rounded-lg bg-black/40">
      <span className="text-pink-400">•</span>
      <p>HTML5 & JavaScript (Infosys Springboard)</p>
    </div>

    <div className="flex items-center gap-2 p-3 rounded-lg bg-black/40 sm:col-span-2">
      <span className="text-pink-400">•</span>
      <p>Participated in <b>All India Google Solution Challenge</b> with project <b>SkillSwap</b></p>
    </div>

    <div className="flex items-center gap-2 p-3 rounded-lg bg-black/40 sm:col-span-2">
      <span className="text-pink-400">•</span>
      <p>Secured <b>Runner-Up</b> in Hackathon with <b>License Recognition Project</b> (VerifyIt)</p>
    </div>
  </div>
</div>

{/* Achievements Section */}
<div className="mt-10 bg-[#151030] p-6 rounded-2xl shadow-lg border border-green-300">
  <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
    <span className="bg-gradient-to-r from-green-400 to-teal-400 p-2 rounded-lg">🏆</span>
    Achievements
  </h3>

  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
    <div className="flex items-center gap-2 p-3 rounded-lg bg-black/40">
      <span className="text-green-400">•</span>
      <p>⭐ 5-Star in SQL (HackerRank)</p>
    </div>

    <div className="flex items-center gap-2 p-3 rounded-lg bg-black/40">
      <span className="text-green-400">•</span>
      <p>Solved <b>70+ problems</b> on LeetCode</p>
    </div>
  </div>
</div>

        {/* Service cards below */}
        <div className='mt-20 flex justify-center flex-wrap gap-7'>
          {services.map((service) => (
            <ServiceCard key={service.title} service={service} />
          ))}
        </div>
      </div>

      <Footer />
    </div>
  );
}

export default About;
