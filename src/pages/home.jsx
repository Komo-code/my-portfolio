import komo from "../assets/komo.jpeg";

function Home() {
  return (
    <section
      id="home"
      className="min-h-screen flex flex-col md:flex-row items-center justify-center bg-gray-50 px-6 md:px-16 py-20 gap-12"
    >
      {/* Left Side */}
      <div className="md:w-1/2 flex flex-col justify-center items-center md:items-start gap-6 text-center md:text-left">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-800 leading-tight">
          Hey, <span className="text-gray-600">I’m Joseph Komo</span>
        </h1>

        <p className="text-base sm:text-lg md:text-xl text-gray-700 max-w-xl">
          A passionate Software Engineer building fast, scalable, and user-friendly
          web applications using <span className="font-semibold">React</span>, 
          <span className="font-semibold"> Node.js</span>, and <span className="font-semibold">TailwindCSS</span>.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 mt-6">
          <button
            onClick={() =>
              document.getElementById("contact")?.scrollIntoView({
                behavior: "smooth",
              })
            }
            className="bg-gray-800 text-white px-6 py-3 rounded-xl font-semibold hover:bg-black transition-all duration-300 shadow-md"
          >
            Say Hi 👋
          </button>

          <a
            href="#projects"
            className="border-2 border-gray-800 text-gray-800 px-6 py-3 rounded-xl font-semibold hover:bg-gray-800 hover:text-white transition-all duration-300 text-center"
          >
            View Projects
          </a>
        </div>
      </div>

      {/* Right Side: Profile Image */}
      <div className="md:w-1/2 flex justify-center items-center">
        <img
          src={komo}
          alt="Joseph Komo"
          className="rounded-full w-56 h-56 sm:w-64 sm:h-64 md:w-80 md:h-80 shadow-xl border-4 border-gray-800 object-cover transform transition-transform duration-500 hover:scale-105"
        />
      </div>
    </section>
  );
}

export default Home;
