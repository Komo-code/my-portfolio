import React from 'react';

function Contact() {
  return (
    <section className="min-h-screen flex flex-col md:flex-row items-center justify-center bg-gradient-to-r from-green-400 to-green-200 p-8 gap-12">
      
      {/* Left Side: Contact Info */}
      <div className="md:w-1/2 flex flex-col justify-center items-start gap-6">
        <h2 className="text-4xl md:text-5xl font-bold text-gray-800">
          Get in <span className="text-green-700">Touch</span>
        </h2>
        <p className="text-lg md:text-xl text-gray-700">
          I’d love to hear from you! Whether it’s a project inquiry, collaboration, or just saying hi, feel free to reach out.
        </p>
        
        <div className="mt-4 flex flex-col gap-4 text-gray-700 text-lg md:text-xl">
          <p><span className="font-semibold">Phone:</span> +254 712113436</p>
          <p><span className="font-semibold">Email:</span> jkomo1202@gmail.com</p>
        </div>
      </div>

      {/* Right Side: Contact Form */}
      <div className="md:w-1/2 w-full bg-white p-8 rounded-2xl shadow-lg">
        <form className="flex flex-col gap-4">
          <input
            type="text"
            placeholder="Your Name"
            className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-700"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-700"
          />
          <textarea
            placeholder="Your Message"
            rows="5"
            className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-700"
          ></textarea>
          <button
            type="submit"
            className="bg-green-700 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-800 transition"
          >
            Send Message
          </button>
        </form>
      </div>

    </section>
  );
}

export default Contact;
