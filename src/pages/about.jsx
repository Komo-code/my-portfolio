function About() {
  return (
    <section
      id="about"
      className="min-h-screen flex flex-col md:flex-row items-center justify-center bg-gray-50 px-6 md:px-16 py-20 gap-14"
    >
      {/* Left Side */}
      <div className="md:w-1/2 flex flex-col justify-center items-center md:items-start gap-6 text-center md:text-left">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-800">
          About <span className="text-gray-600">Me</span>
        </h2>

        <p className="text-base sm:text-lg md:text-xl text-gray-700 max-w-xl leading-relaxed">
          I’m a Full-Stack Web Developer building responsive, high-performance
          web applications using <span className="font-semibold">React</span>,{" "}
          <span className="font-semibold">Node.js</span>, and{" "}
          <span className="font-semibold">TailwindCSS</span>.
        </p>

        <p className="text-base sm:text-lg md:text-xl text-gray-700 max-w-xl leading-relaxed">
          My goal is to leverage modern web technologies and databases like{" "}
          <span className="font-semibold">MySQL</span> to create secure, real-world
          solutions that make a meaningful impact.
        </p>

        <div className="w-full max-w-xl mt-4">
          <h3 className="text-xl sm:text-2xl font-semibold text-gray-800 mb-2">
            Skills
          </h3>
          <ul className="list-disc list-inside text-gray-700 text-base sm:text-lg space-y-2">
            <li>
              <span className="font-semibold">Frontend:</span> HTML5, CSS3,
              JavaScript (ES6+), React, TailwindCSS
            </li>
            <li>
              <span className="font-semibold">Backend:</span> Node.js, Express,
              MySQL
            </li>
            <li>
              <span className="font-semibold">Soft Skills:</span> Problem-solving,
              Communication, Teamwork
            </li>
          </ul>
        </div>
      </div>

      {/* Right Side: Fun Fact Card */}
      <div className="md:w-1/2 flex justify-center items-center">
        <div className="bg-white border border-gray-300 p-8 md:p-10 rounded-3xl shadow-lg max-w-md text-center transform transition-transform duration-500 hover:scale-105">
          <h3 className="text-xl sm:text-2xl font-bold mb-4 text-gray-800">
            Fun Fact 🤍
          </h3>
          <p className="text-base sm:text-lg text-gray-700 leading-relaxed">
            I enjoy tackling challenging projects, learning new technologies, and
            building portfolio-worthy apps that solve real problems.
          </p>
        </div>
      </div>
    </section>
  );
}

export default About;
