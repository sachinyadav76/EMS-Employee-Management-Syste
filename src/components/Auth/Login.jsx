import { use, useState } from "react";

function Login({ handleLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const submitHandler = (e) => {
    e.preventDefault();
    handleLogin(email, password);
    setEmail("");
    setPassword("");
  };

  return (
    <div className="relative flex items-center justify-center min-h-screen w-full overflow-hidden bg-black">

      {/* Office Background */}
      <div className="absolute inset-0 overflow-hidden">

        {/* Main Gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-slate-900 to-black"></div>

        {/* Laptop UI */}
        <div className="absolute top-20 left-20 w-48 h-32 bg-white/5 border border-emerald-500/20 rounded-xl rotate-[-15deg] animate-pulse">
          <div className="h-4 bg-emerald-500/30 rounded-t-xl"></div>

          <div className="p-3 space-y-2">
            <div className="h-2 bg-emerald-400/30 rounded"></div>
            <div className="h-2 bg-cyan-400/20 rounded w-3/4"></div>
            <div className="h-2 bg-purple-400/20 rounded w-1/2"></div>
          </div>
        </div>

        {/* Analytics Dashboard */}
        <div className="absolute top-24 right-24 w-60 h-40 bg-white/5 border border-white/10 rounded-2xl backdrop-blur-md animate-pulse">
          <div className="p-4">
            <div className="h-2 bg-white/20 rounded w-24"></div>

            <div className="mt-6 flex items-end gap-2">
              <div className="w-4 h-10 bg-emerald-500 rounded"></div>
              <div className="w-4 h-16 bg-emerald-400 rounded"></div>
              <div className="w-4 h-24 bg-emerald-300 rounded"></div>
              <div className="w-4 h-14 bg-emerald-400 rounded"></div>
            </div>
          </div>
        </div>

        {/* Employee Stats */}
        <div className="absolute bottom-20 left-32 w-56 h-36 bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl animate-bounce">
          <div className="p-4">
            <div className="text-xs text-gray-400">Employees</div>

            <div className="flex gap-2 mt-4">
              <div className="h-16 w-4 bg-emerald-500 rounded"></div>
              <div className="h-10 w-4 bg-cyan-500 rounded"></div>
              <div className="h-20 w-4 bg-purple-500 rounded"></div>
              <div className="h-14 w-4 bg-yellow-500 rounded"></div>
            </div>
          </div>
        </div>

        {/* Employee Icons */}
        <div className="absolute bottom-32 right-20 flex gap-4">
          <div className="w-14 h-14 rounded-full bg-emerald-500/20 border border-emerald-400/30 animate-ping"></div>
          <div className="w-14 h-14 rounded-full bg-cyan-500/20 border border-cyan-400/30 animate-pulse"></div>
          <div className="w-14 h-14 rounded-full bg-purple-500/20 border border-purple-400/30 animate-bounce"></div>
        </div>

        {/* Grid */}
        <div className="absolute inset-0 opacity-10">
          <div className="h-full w-full bg-[linear-gradient(to_right,#ffffff10_1px,transparent_1px),linear-gradient(to_bottom,#ffffff10_1px,transparent_1px)] bg-[size:60px_60px]"></div>
        </div>

      </div>

      {/* Login Card */}
      <div
        className="
        relative z-10
        w-[90%]
        max-w-md
        bg-white/10
        backdrop-blur-2xl
        border border-white/10
        rounded-3xl
        p-8
        shadow-[0_20px_80px_rgba(0,0,0,0.6)]
        hover:scale-105
        transition-all
        duration-500
      "
      >
        {/* Heading */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">
            EMS Portal
          </h1>

          <p className="text-gray-400">
            Employee Management System Login
          </p>
        </div>

        <form
          onSubmit={(e) => {
            submitHandler(e);
          }}
          className="flex flex-col gap-5"
        >
          <input
            onChange={(e) => {
              setEmail(e.target.value);
            }}
            value={email}
            required
            type="email"
            placeholder="Enter your email"
            className="w-full rounded-xl border border-gray-700 bg-black/30 px-5 py-4 text-white outline-none transition-all duration-300 focus:border-emerald-500 focus:shadow-[0_0_20px_rgba(16,185,129,0.4)] placeholder:text-gray-500"
          />

          <input
            onChange={(e) => {
              setPassword(e.target.value);
            }}
            value={password}
            required
            type="password"
            placeholder="Enter your password"
            className="w-full rounded-xl border border-gray-700 bg-black/30 px-5 py-4 text-white outline-none transition-all duration-300 focus:border-emerald-500 focus:shadow-[0_0_20px_rgba(16,185,129,0.4)] placeholder:text-gray-500"
          />

          <p className="text-right text-sm text-gray-400 cursor-pointer hover:text-emerald-400 transition">
            Forgot Password?
          </p>

          <button className="group relative overflow-hidden rounded-xl bg-emerald-500 py-4 text-lg font-semibold text-white transition-all duration-300 hover:scale-105 hover:bg-emerald-400 hover:shadow-[0_0_30px_rgba(16,185,129,0.6)]">
            <span className="relative z-10">Log In</span>

            <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full"></div>
          </button>
        </form>

        <p className="mt-6 text-center text-gray-500 text-sm">
          Secure Employee Access 🔒
        </p>
      </div>
    </div>
  );
}

export default Login;