import React from "react";

const Register = () => {
  return (
    <div className="flex min-h-screen bg-gray-50 antialiased">
      {/* Left Section - Form */}
      <div className="flex flex-col justify-center items-center w-full md:w-5/12 lg:w-4/12 bg-white p-6 md:p-12">
        

        {/* Updated form container with smoother shadow and slightly rounded corners */}
        <form className="w-full max-w-sm bg-white rounded-xl p-8 shadow-2xl border border-gray-100">
          <h2 className="text-3xl font-extrabold text-center text-red-700 mb-8 tracking-tight">
            🩸 Blood Bank Registration
          </h2>

          {/* Form Fields - Applied uniform spacing and modern input styles */}
          
          {/* Name */}
          <div className="mb-5">
            <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
            <input
              type="text"
              placeholder="Enter your full name"
              className="w-full border-gray-300 border-2 rounded-lg px-4 py-2.5 text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 transition duration-150 ease-in-out shadow-sm"
            />
          </div>

          {/* Email */}
          <div className="mb-5">
            <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full border-gray-300 border-2 rounded-lg px-4 py-2.5 text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 transition duration-150 ease-in-out shadow-sm"
            />
          </div>

          {/* Password */}
          <div className="mb-5">
            <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
            <input
              type="password"
              placeholder="Enter password"
              className="w-full border-gray-300 border-2 rounded-lg px-4 py-2.5 text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 transition duration-150 ease-in-out shadow-sm"
            />
          </div>

          {/* City */}
          <div className="mb-5">
            <label className="block text-sm font-medium text-gray-700 mb-2">City</label>
            <input
              type="text"
              placeholder="Enter your city"
              className="w-full border-gray-300 border-2 rounded-lg px-4 py-2.5 text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 transition duration-150 ease-in-out shadow-sm"
            />
          </div>

          {/* Phone */}
          <div className="mb-5">
            <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
            <input
              type="tel"
              placeholder="Enter phone number"
              className="w-full border-gray-300 border-2 rounded-lg px-4 py-2.5 text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 transition duration-150 ease-in-out shadow-sm"
            />
          </div>

          {/* Role */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">Role</label>
            <select className="w-full border-gray-300 border-2 rounded-lg px-4 py-2.5 text-gray-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 appearance-none bg-white transition duration-150 ease-in-out shadow-sm">
              <option value="donor">Donor (I want to donate)</option>
              <option value="recipient">Recipient (I need blood)</option>
              <option value="admin">Admin</option>
              <option value="hospital">Hospital</option>
              <option value="organization">Organization</option>
            </select>
          </div>

          {/* Register Button - More vibrant color, hover effect, and shadow */}
          <button
            type="submit"
            className="w-full bg-red-600 text-white font-bold py-3 rounded-xl hover:bg-red-700 transition duration-300 ease-in-out shadow-lg shadow-red-300/50 transform hover:scale-[1.01] focus:outline-none focus:ring-4 focus:ring-red-500 focus:ring-opacity-50"
          >
            Register Now
          </button>
          
          <p className="mt-4 text-center text-sm text-gray-500">
            Already have an account? <a href="#" className="font-semibold text-red-600 hover:text-red-700">Login here</a>
          </p>
        </form>
      </div>

      {/* Right Section - Banner (More prominent on desktop) */}
      <div className="hidden md:flex md:w-7/12 lg:w-8/12">
        <img
          src="https://plus.unsplash.com/premium_photo-1682310180665-40d421dea31f?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8Ymxvb2QlMjBkb25hdGlvbnxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=400https://plus.unsplash.com/premium_photo-1682309740788-04a5451ee019?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8Ymxvb2QlMjBkb25hdGlvbnxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=400"
          alt="Register Banner"
          className="w-full h-full object-cover"
        />
      </div>
    </div>
  );
};

export default Register;