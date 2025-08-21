import React from 'react';
//import { VerticalTimeline, VerticalTimelineElement } from 'react-vertical-timeline-component';
//import 'react-vertical-timeline-component/style.min.css';
import { experiences } from '../constants';
import Footer from './Footer';



const Experience = () => {
  return (
    <div className='experience bg-black w-screen text-white pt-4 pt-16 overflow-x-hidden' id='experience'>
      <div className='pt-12 sm:px-16'>
        <p className='font-light'>MY JOURNEY SO FAR.</p>
        <h2 className='text-4xl sm:text-5xl font-extrabold mt-2'>Work Experience.</h2>
      </div>
      <div className="timeline max-w-3xl mx-auto">
        {experiences.map((exp, index) => (
          <div
            key={index}
            className="timeline-item flex flex-col sm:flex-row items-start mb-8"
          >
            <div className="date sm:w-1/4 text-gray-400 font-medium">
              {exp.duration}
            </div>
            <div className="content sm:w-3/4 bg-gray-800 p-6 rounded-lg ml-0 sm:ml-8">
              <h3 className="text-xl font-bold">{exp.role}</h3>
              <p className="text-gray-300 mb-4">{exp.company}</p>
              <ul className="list-disc list-inside space-y-2">
                {exp.points.map((point, idx) => (
                  <li key={idx} className="text-gray-200 text-sm">
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div> 
      <Footer/>
    </div>
  )
}

export default Experience;