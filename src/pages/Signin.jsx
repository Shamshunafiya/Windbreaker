import { useState } from "react";

const Signup = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    agree: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({
      ...form,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.agree) {
      alert("You must agree to Terms & Conditions");
      return;
    }

    if (form.password !== form.confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    alert("Successfully Registered!");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">

      <div className="flex w-[90%] max-w-5xl bg-white rounded-xl shadow-lg overflow-hidden">

        {/* LEFT SIDE */}
        <div className="hidden md:flex flex-col justify-center items-start bg-gradient-to-br from-teal-600 to-cyan-700 text-white p-10 w-1/2">
          <h1 className="text-3xl font-bold mb-4">COMPANY</h1>
          <h2 className="text-2xl">Start your</h2>
          <h3 className="text-4xl font-bold">Journey.</h3>
          <h4 className="text-4xl font-bold mb-6">Today.</h4>

          <div className="flex items-center gap-3 cursor-pointer">
            <span className="w-10 h-[2px] bg-white"></span>
            <p className="hover:underline">Learn More</p>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="w-full md:w-1/2 p-8">
          <h1 className="text-2xl font-bold mb-6 text-center">Sign Up</h1>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">

            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={form.name}
              onChange={handleChange}
              className="p-2 border rounded-md focus:ring-2 focus:ring-teal-500"
            />

            <input
              type="email"
              name="email"
              placeholder="Email"
              value={form.email}
              onChange={handleChange}
              className="p-2 border rounded-md focus:ring-2 focus:ring-teal-500"
            />

            <input
              type="text"
              name="phone"
              placeholder="Mobile Number"
              value={form.phone}
              onChange={handleChange}
              className="p-2 border rounded-md focus:ring-2 focus:ring-teal-500"
            />

            <input
              type="password"
              name="password"
              placeholder="Password"
              value={form.password}
              onChange={handleChange}
              className="p-2 border rounded-md focus:ring-2 focus:ring-teal-500"
            />

            <input
              type="password"
              name="confirmPassword"
              placeholder="Confirm Password"
              value={form.confirmPassword}
              onChange={handleChange}
              className="p-2 border rounded-md focus:ring-2 focus:ring-teal-500"
            />

            {/* TERMS */}
            <div className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                name="agree"
                checked={form.agree}
                onChange={handleChange}
              />
              <label>
                I agree all statements in{" "}
                <span className="text-teal-600 font-semibold">
                  Terms & Conditions
                </span>
              </label>
            </div>

            {/* LOGIN LINK */}
            <p className="text-sm text-center">
              Already have an account?{" "}
              <a href="/login" className="text-teal-600 font-semibold">
                Login Now
              </a>
            </p>

            {/* BUTTON */}
            <button
              type="submit"
              className="bg-teal-600 text-white py-2 rounded-md hover:bg-teal-700 transition"
            >
              Register
            </button>

          </form>
        </div>

      </div>
    </div>
  );
};

export default Signup;