import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Phone, Search, Briefcase, Menu, X } from 'lucide-react';
import login from '../pages/Login.jsx';
import register from '../pages/Register.jsx';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();

  // Handler for Sign In button click
  const handleSignInClick = () => {
    navigate('/login');
  };

  // Handler for Sign Up button click
  const handleSignUpClick = () => {
    navigate('/register');
  };

  return (
    <header className="bg-white shadow-sm">
      <nav className="container mx-auto px-4 py-4">
        {/* Top Bar */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-4 md:space-x-8">
            <Link to="/" className="flex items-center space-x-2">
              <Briefcase className="w-6 h-6 md:w-8 md:h-8 text-blue-600" />
              <span className="text-xl md:text-2xl font-bold text-gray-900">MyJob</span>
            </Link>
            
            {/* Desktop Menu */}
            <div className="hidden lg:flex space-x-6">
              <Link to="/" className="text-gray-700 hover:text-blue-600 cursor-pointer">Home</Link>
              <Link to="/find-job" className="text-gray-700 hover:text-blue-600 cursor-pointer">Find Job</Link>
              <Link to="/candidates" className="text-gray-700 hover:text-blue-600 cursor-pointer">Candidates</Link> 
              <Link to="/support" className="text-gray-700 hover:text-blue-600 cursor-pointer">Customer Supports</Link>
            </div>
          </div>

          {/* Right Side Actions */}
          <div className="flex items-center space-x-2 md:space-x-4">
    
            <button 
              onClick={handleSignInClick}
              className="hidden md:block text-blue-600 font-medium text-sm cursor-pointer hover:text-blue-700 transition-colors"
            >
              Sign In
            </button>
            <button 
              onClick={handleSignUpClick}
              className="hidden md:block bg-blue-600 text-white px-4 md:px-6 py-2 rounded hover:bg-blue-700 text-sm cursor-pointer transition-colors"
            >
              Sign Up
            </button>
            
            {/* Mobile Menu Button */}
            <button 
              className="lg:hidden text-gray-700"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

       
        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden mt-4 pb-4 border-t border-gray-200">
            <div className="flex flex-col space-y-3 mt-4">
              <Link to="/" className="text-gray-700 hover:text-blue-600 py-2">Home</Link>
              <Link to="/find-job" className="text-gray-700 hover:text-blue-600 py-2">Find Job</Link>
              <Link to="/employers" className="text-gray-700 hover:text-blue-600 py-2">Employers</Link>
              <Link to="/candidates" className="text-gray-700 hover:text-blue-600 py-2">Candidates</Link>
              <Link to="/pricing" className="text-gray-700 hover:text-blue-600 py-2">Pricing Plans</Link>
              <Link to="/support" className="text-gray-700 hover:text-blue-600 py-2">Customer Supports</Link>
              <div className="flex items-center space-x-2 text-gray-700 py-2">
                <Phone className="w-4 h-4" />
                <span className="text-sm">+1-202-555-0178</span>
              </div>
              <button 
                onClick={handleSignInClick}
                className="text-blue-600 font-medium text-left py-2 hover:text-blue-700"
              >
                Sign In
              </button>
              <button 
                onClick={handleSignUpClick}
                className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 text-center transition-colors"
              >
                Post A Jobs
              </button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}