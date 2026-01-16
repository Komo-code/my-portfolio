import dp from '../assets/dp.png';

function Home() {
  return (
    <section className="min-h-screen flex flex-col md:flex-row items-center justify-center bg-gradient-to-r from-green-200 to-green-400 p-8 gap-8">
      
      {/* Left Side: Intro */}
      <div className="md:w-1/2 flex flex-col justify-center items-start gap-6">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-800">
          Hey, <span className="text-green-700">I’m Joseph Komo</span>
        </h1>
        <p className="text-lg md:text-xl text-gray-700">
          A passionate Software Engineer building modern web applications with React, Node.js, and TailwindCSS.
        </p>
        <button className="bg-green-700 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-800 transition">
          Say Hi!
        </button>
      </div>

      {/* Right Side: Profile Image */}
      <div className="md:w-1/2 flex justify-center items-center">
        <img
          src={dp}
          alt="dp"
          className="rounded-full w-64 h-64 md:w-80 md:h-80 shadow-lg border-4 border-green-700 object-cover"
        />
      </div>
    </section>
  );
}

export default Home;
