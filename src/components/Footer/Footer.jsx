

import { FaGithub, FaLinkedin, FaFacebook } from "react-icons/fa";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-10 my-28 w-full">
      
      <div className="max-w-6xl mx-auto px-4 flex flex-wrap justify-between gap-8">
        
       
        <div className="min-w-[200px]">
          <h2 className="text-xl font-bold mb-3">MyApp</h2>
          <p className="text-gray-400">Building modern web apps 🚀</p>
        </div>

        {/* Links */}
        <div className="min-w-[200px]">
          <h3 className="text-lg font-semibold mb-3">Links</h3>
          <ul className="space-y-2">
            <li><a href="#" className="text-white">Home</a></li>
            <li><a href="#" className="text-white">About</a></li>
            <li><a href="#" className="text-white">Projects</a></li>
          </ul>
        </div>

        {/* Contact */}
        <div className="min-w-[200px]">
          <h3 className="text-lg font-semibold mb-3">Contact</h3>
          <p className="text-gray-400">Email: mostafaahmed2005e@gmail.com </p>
          <p className="text-gray-400">Phone: +20 1129118472</p>
        </div>

        {/* Social */}
       <div className="min-w-[200px] text-white">
  <h3 className="text-lg font-semibold mb-3">Follow Me</h3>

  <div className="flex gap-4 text-xl text-white">
    
    <a
      href="https://github.com/moustafa-ahmed-2"
      target="_blank"
      rel="noreferrer"
      className="hover:text-gray-400 transition"
    >
      <FaGithub />
    </a>

    <a
      href="https://www.linkedin.com/in/mostafa-ahmed-80614a361"
      target="_blank"
      rel="noreferrer"
      className="hover:text-gray-400 transition"
    >
      <FaLinkedin />
    </a>

    <a
      href="#"
      className="hover:text-gray-400 transition"
    >
      <FaFacebook />
    </a>

  </div>
</div>
      </div>

     
      <div className="text-center border-t border-gray-700 mt-8 pt-4 text-gray-400">
        <p>© 2026 MyApp. All rights reserved.</p>
      </div>

    </footer>
  );
};

export default Footer;