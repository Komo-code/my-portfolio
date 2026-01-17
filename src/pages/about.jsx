import React from 'react';

function About() {
  return (
    <section className="min-h-screen flex flex-col md:flex-row items-center justify-center bg-gradient-to-r from-green-400 to-green-200 p-8 gap-12">
      
      {/* Left Side: About Text */}
      <div className="md:w-1/2 flex flex-col justify-center items-start gap-6">
        <h2 className="text-4xl md:text-5xl font-bold text-gray-800">
          About <span className="text-green-700">Me</span>
        </h2>
        <p className="text-lg md:text-xl text-gray-700">
          I am an aspiring Full-Stack Web Developer with a strong foundation in frontend and backend technologies. 
          I specialize in building responsive and high-performance web applications using <span className="font-semibold">React.js</span>, <span className="font-semibold">Node.js</span>, and <span className="font-semibold">TailwindCSS</span>.
        </p>
        <p className="text-lg md:text-xl text-gray-700">
          My goal is to leverage my knowledge of modern web technologies and databases like <span className="font-semibold">MySQL</span> to create solutions that solve real-world problems efficiently and securely.
        </p>

        <h3 className="text-2xl font-semibold text-gray-800 mt-4">Skills:</h3>
        <ul className="list-disc list-inside text-gray-700 text-lg md:text-xl space-y-1">
          <li>Frontend: HTML5, CSS3, JavaScript (ES6+), React.js, TailwindCSS</li>
          <li>Backend: Node.js, Express, MySQL</li>
          <li>Soft Skills: Problem-solving, Communication, Teamwork & Collaboration</li>
        </ul>
      </div>

      {/* Right Side: Fun Fact / Image */}
      <div className="md:w-1/2 flex justify-center items-center">
        <div className="bg-green-700 text-white p-8 rounded-2xl shadow-lg">
          <h3 className="text-2xl font-bold mb-4">Fun Fact</h3>
          <p className="text-lg md:text-xl">
            I love coding challenging projects, learning new web technologies, and building portfolio-worthy apps that make an impact.
          </p>
        </div>
      </div>
      
    </section>
  );
}

export default About;
