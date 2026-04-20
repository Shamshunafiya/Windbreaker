import React, { useState } from "react";
import { useLocation } from "react-router-dom";

function Login() {
  const location = useLocation();

  const [isLoginMode, setIsLoginMode] = useState(
    location.state?.mode === "signup" ? false : true
  );

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: ""
  });

  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-teal-100 via-cyan-100 to-teal-200">
      
      {/* Glass Card */}
      <div className="w-[420px] p-8 rounded-3xl backdrop-blur-lg bg-white/30 border border-white/40 shadow-2xl">

        {/* Header */}
        <h2 className="text-3xl font-semibold text-center text-teal-800 mb-6">
          {isLoginMode ? "Welcome Back" : "Create Account"}
        </h2>

        {/* Tabs */}
        <div className="relative flex h-12 mb-8 rounded-full bg-white/40 backdrop-blur-md">
          
          <div
            className={`absolute top-0 h-full w-1/2 rounded-full bg-gradient-to-r from-teal-600 to-cyan-400 transition-all duration-500 ease-in-out ${
              isLoginMode ? "left-0" : "left-1/2"
            }`}
          ></div>

          <button
            onClick={() => setIsLoginMode(true)}
            className={`w-50 z-5 font-medium transition ${
              isLoginMode ? "text-white" : "text-teal-800"
            }`}
          >
            Login
          </button>

          <button
            onClick={() => setIsLoginMode(false)}
            className={`w-50 z-5 font-medium transition ${
              !isLoginMode ? "text-white" : "text-teal-800"
            }`}
          >
            Signup
          </button>
        </div>

        {/* Form */}
        <form className="space-y-6">

          {/* Floating Input */}
          {!isLoginMode && (
            <div className="relative">
              <input
                type="text"
                required
                className="peer w-full p-3 bg-transparent border-b-1 border-teal-200 focus:border-cyan-500 outline-none"
              />
              <label className="absolute left-2 top-3 text-gray-500 text-sm transition-all 
              peer-focus:-top-3 peer-focus:text-xs peer-focus:text-cyan-600 
              peer-valid:-top-3">
                Name
              </label>
            </div>
          )}

          <div className="relative">
            <input
              type="email"
              required
              className="peer w-full p-3 bg-transparent border-b-1 border-teal-200 focus:border-cyan-500 outline-none"
            />
            <label className="absolute left-2 top-3 text-gray-500 text-sm transition-all 
            peer-focus:-top-3 peer-focus:text-xs peer-focus:text-cyan-600 
            peer-valid:-top-3 peer-valid:text-xs">
              Email
            </label>
          </div>

          <div className="relative">
            <input
              type="password"
              required
              className="peer w-full p-3 bg-transparent border-b-1 border-teal-200 focus:border-cyan-500 outline-none"
            />
            <label className="absolute left-2 top-3 text-gray-500 text-sm transition-all 
            peer-focus:-top-3 peer-focus:text-xs peer-focus:text-cyan-600 
            peer-valid:-top-3 peer-valid:text-xs">
              Password
            </label>
          </div>

          {!isLoginMode && (
            <div className="relative">
              <input
                type="password"
                required
                className="peer w-full p-3 bg-transparent border-b-1 border-teal-200 focus:border-cyan-500 outline-none"
              />
              <label className="absolute left-2 top-3 text-gray-500 text-sm transition-all 
              peer-focus:-top-3 peer-focus:text-xs peer-focus:text-cyan-600 
              peer-valid:-top-3 peer-valid:text-xs">
                Confirm Password
              </label>
            </div>
          )}

          {isLoginMode && (
            <div className="text-right">
              <a href="#" className="text-cyan-600 hover:underline text-sm">
                Forgot password?
              </a>
            </div>
          )}

          {/* Button */}
          <button className="w-full p-3 rounded-full bg-teal-700  text-white font-medium 
          shadow-lg hover:scale-105 active:scale-98 transition-all duration-200">
            {isLoginMode ? "Login" : "Signup"}
          </button>

          {/* Toggle */}
          <p className="text-center text-gray-700">
            {isLoginMode
              ? "Don't have an account?"
              : "Already have an account?"}{" "}
            <span
              onClick={() => setIsLoginMode(!isLoginMode)}
              className="text-cyan-600 cursor-pointer hover:underline"
            >
              {isLoginMode ? "Signup now" : "Login"}
            </span>
          </p>
        </form>
      </div>
    </div>
  );
}

export default Login;