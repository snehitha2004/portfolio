// src/components/Home.jsx
import React, { useEffect, useRef, useState } from "react";
import { name } from "../constants";
import { Github, Linkedin } from "lucide-react";
import { Link } from "react-router-dom";

const TYPING_DELAY_MS = 120;

const Home = () => {
  const indexRef = useRef(0);
  const [text, setText] = useState("");

  useEffect(() => {
		const interval = setInterval(() => {
			if (indexRef.current < name.length) {
				indexRef.current++;
				setText(() => text + name[indexRef.current - 1]);
			}
		}, 500);
		return () => clearInterval(interval);
	}, [text]);



  return (
    <div className="area relative z-0 bg-black w-screen h-screen pt-20">
      <ul className="circles">
          <li></li>
				  <li></li>
				  <li></li>
				  <li></li>
				  <li></li>
				  <li></li>
				  <li></li>
				  <li></li>
				  <li></li>
				  <li></li>
      </ul>

      <div
        id="hero"
        className="hero relative h-[calc(100vh)] flex flex-col justify-center items-center text-white text-center px-4"
      >
        <div className="pt-4 backdrop-blur-sm rounded-3xl">
          <h1 className="text-6xl sm:text-7xl font-extrabold mt-2">
            Hi, I&apos;m&nbsp;
            <span className="text-yellow-200 font-extrabold">{text}</span>
            <span className="blinking-cursor">|</span>
          </h1>

          <p className="mt-2 text-lg sm:text-xl text-gray-300 font-medium">
            Student | GDG Designer | NSS Member
          </p>

          <p className="mt-3 text-base sm:text-lg text-gray-400">
            I love to learn and build scalable and optimized backend systems.
          </p>

          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <Link
              to="/projects"
              className="px-6 py-3 rounded-lg bg-gray-800 text-white font-semibold shadow-md hover:bg-gray-700 transition"
            >
              Explore My Work →
            </Link>

            <Link
              to="/contact"
              className="px-6 py-3 rounded-lg border border-gray-600 text-gray-300 font-semibold hover:bg-gray-700 hover:text-white transition"
            >
              Let&apos;s Connect
            </Link>
          </div>

          <div className="mt-6 flex justify-center gap-6">
            <a
              href="https://github.com/snehitha2004"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 flex items-center justify-center rounded-full border border-gray-600 text-gray-300 hover:bg-gray-700 hover:text-white transition"
            >
              <Github className="w-5 h-5" />
            </a>
            <a
              href="https://www.linkedin.com/in/snehitha1/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 flex items-center justify-center rounded-full border border-gray-600 text-gray-300 hover:bg-gray-700 hover:text-white transition"
            >
              <Linkedin className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
