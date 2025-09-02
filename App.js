import React from "react";
import "./style.css"; // if you're using extra CSS
import "./App.css";   // if Tailwind is configured

function App() {
  return (
    <>
      {/* Header */}
      <header className="fixed top-0 left-0 w-full bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 text-white shadow-lg z-50">
        <div className="container mx-auto flex items-center justify-between py-4 px-6">
          
          {/* Intro Text */}
          <div>
            <h1 className="text-2xl md:text-3xl font-bold">
              Hello, I'm Chetan 👋
            </h1>
            <p className="text-gray-300 text-sm md:text-base">
              Electronics Engineer | Web Dev | ML Enthusiast
            </p>
          </div>

          {/* Profile Image */}
          <img
            src="/images/profile.jpg"   // <-- put your photo in public/images/
            alt="Chetan"
            className="w-16 h-16 md:w-20 md:h-20 rounded-full border-2 border-white shadow-md object-cover"
          />
        </div>
      </header>

      {/* Main Content */}
      <main className="pt-24 px-6">
        {/* Your sections like About, Projects, Contact go here */}
      </main>
    </>
  );
}

export default App;
