import React from "react";

function Contact() {
  return (
    <section
      id="contact"
      className="min-h-screen flex flex-col md:flex-row items-center justify-center bg-gray-50 px-6 md:px-16 py-20 gap-14"
    >
      {/* Left Side: Contact Info */}
      <div className="md:w-1/2 flex flex-col justify-center items-center md:items-start gap-6 text-center md:text-left">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-800">
          Get in <span className="text-gray-600">Touch</span>
        </h2>
        <p className="text-base sm:text-lg md:text-xl text-gray-700 max-w-md leading-relaxed">
          I’d love to hear from you! Whether it’s a project inquiry, collaboration, or
          just saying hi, feel free to reach out.
        </p>

        <div className="mt-4 flex flex-col gap-3 text-gray-700 text-base sm:text-lg md:text-xl">
          <p>
            <span className="font-semibold">Phone:</span> +254 712113436
          </p>
          <p>
            <span className="font-semibold">Email:</span> jkomo1202@gmail.com
          </p>
        </div>
      </div>

      {/* Right Side: Contact Form */}
      <div className="md:w-1/2 w-full bg-white border border-gray-200 p-8 md:p-10 rounded-3xl shadow-lg">
        <form className="flex flex-col gap-4">
          <input
            type="text"
            placeholder="Your Name"
            className="border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-gray-600 transition"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-gray-600 transition"
          />
          <textarea
            placeholder="Your Message"
            rows="5"
            className="border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-gray-600 transition"
          ></textarea>
          <button
            type="submit"
            className="bg-gray-800 text-white px-6 py-3 rounded-xl font-semibold hover:bg-black transition shadow-md"
          >
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
}

export default Contact;
