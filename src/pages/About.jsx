import React from 'react';
import logo from '../assets/logo.png'; // Make sure your logo file is here or adjust path

const About = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex flex-col items-center py-16 px-4">
      <div className="bg-white shadow-xl rounded-3xl max-w-4xl w-full p-10 text-center">
        {/* Logo */}
        <img
          src={logo}
          alt="ShortLinker Logo"
          className="mx-auto mb-6 w-24 h-24 object-contain"
        />

        {/* Title */}
        <h1 className="text-4xl font-extrabold text-indigo-700 mb-4">
          About ShortLinker
        </h1>

        {/* Description */}
        <p className="text-lg text-gray-700 max-w-3xl mx-auto leading-relaxed">
          ShortLinker is a powerful, fast, and user-friendly URL shortening service designed to simplify your sharing experience.
          Create concise, easy-to-remember links that seamlessly redirect to your original URLs, perfect for social media, emails, and messages.
        </p>

        <p className="mt-6 text-gray-600 max-w-3xl mx-auto">
          Developed using modern web technologies, ShortLinker guarantees reliability, speed, and security, so you can focus on sharing your content without any hassle.
        </p>

        <div className="mt-10">
          <a
            href="/"
            className="inline-block px-8 py-3 bg-indigo-600 text-white font-semibold rounded-full shadow-lg hover:bg-indigo-700 transition"
          >
            Back to Home
          </a>
        </div>
      </div>
    </div>
  );
};

export default About;
