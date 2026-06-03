"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { signIn, signUp } from "@/lib/auth-client"; // Adjust this import path to your project layout
import { AiOutlineLoading3Quarters } from "react-icons/ai";
import { FcGoogle } from "react-icons/fc";

export default function Signup() {
  const router = useRouter();
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Form Field States
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [role, setRole] = useState("seeker"); // Default state selector

  const handleAuthSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      if (isLogin) {
        // --- Better Auth Sign In Execution ---
        const { error: signInError } = await signIn.email({
          email,
          password,
          callbackURL: "/", // Redirects to homepage upon login success
        });

        if (signInError) throw new Error(signInError.message);
      } else {
        // --- Better Auth Sign Up Execution with Custom Fields ---
        const { error: signUpError } = await signUp.email({
          email,
          password,
          name,
          role, // Pass custom role state directly ('seeker' or 'recruiter')
          callbackURL: "/", 
        });

        if (signUpError) throw new Error(signUpError.message);
      }

      router.refresh();
    } catch (err) {
      setError(err.message || "An unexpected error occurred.");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    try {
      await signIn.social({
        provider: "google",
        callbackURL: "/",
      });
    } catch (err) {
      setError("Failed to initialize Google authentication.");
    }
  };

  return (
    <div className="min-h-screen bg-[#06070B] flex items-center justify-center px-4 py-12 font-sans relative">
      {/* Radial Background Grid Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-indigo-950/20 via-transparent to-transparent pointer-events-none" />

      <div className="w-full max-w-md bg-[#0F111A] border border-gray-800/60 rounded-2xl p-8 shadow-2xl relative z-10 transition-all duration-300">
        
        {/* Brand Header */}
        <div className="text-center mb-6">
          <Link href="/" className="inline-flex items-center gap-1 text-2xl font-bold tracking-tight mb-2">
            <span className="text-[#3B82F6]">hire</span>
            <span className="text-[#F97316] relative flex items-center">
              l
              <span className="inline-block w-2.5 h-2.5 rounded-full border-[2.5px] border-[#F97316] mx-[1px]"></span>
              <span className="inline-block w-2.5 h-2.5 rounded-full border-[2.5px] border-[#F97316] mx-[1px]"></span>
              p
            </span>
          </Link>
          <p className="text-gray-400 text-[14px]">
            {isLogin ? "Welcome back! Please enter your details." : "Create your account to get started."}
          </p>
        </div>

        {/* Error Alert Display */}
        {error && (
          <div className="mb-4 p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-[13px] text-center">
            {error}
          </div>
        )}

        {/* Interactive Form */}
        <form onSubmit={handleAuthSubmit} className="flex flex-col gap-4">
          
          {/* Sign Up Exclusive Input Name field */}
          {!isLogin && (
            <div>
              <label className="block text-xs font-medium text-gray-400 mb-1.5 uppercase tracking-wider">Full Name</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="John Doe"
                className="w-full bg-[#161824] border border-gray-800 focus:border-[#4F46E5] text-white rounded-lg px-4 py-2.5 text-[14px] outline-none transition-colors"
              />
            </div>
          )}

          {/* Standard Auth Fields */}
          <div>
            <label className="block text-xs font-medium text-gray-400 mb-1.5 uppercase tracking-wider">Email Address</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full bg-[#161824] border border-gray-800 focus:border-[#4F46E5] text-white rounded-lg px-4 py-2.5 text-[14px] outline-none transition-colors"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-400 mb-1.5 uppercase tracking-wider">Password</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full bg-[#161824] border border-gray-800 focus:border-[#4F46E5] text-white rounded-lg px-4 py-2.5 text-[14px] outline-none transition-colors"
            />
          </div>

          {/* 🔘 Custom Accent Radio Selector (Visible Only on Signup) */}
          {!isLogin && (
            <div className="mt-1">
              <label className="block text-xs font-medium text-gray-400 mb-2 uppercase tracking-wider">I want to join as a:</label>
              <div className="grid grid-cols-2 gap-3">
                
                {/* Seeker Option */}
                <label className={`flex items-center justify-between px-4 py-3 rounded-lg border cursor-pointer transition-all ${
                  role === "seeker" 
                    ? "bg-[#4F46E5]/10 border-[#4F46E5] text-white" 
                    : "bg-[#161824] border-gray-800 text-gray-400 hover:text-gray-200"
                }`}>
                  <span className="text-[14px] font-medium">Job Seeker</span>
                  <input
                    type="radio"
                    name="role"
                    value="seeker"
                    checked={role === "seeker"}
                    onChange={(e) => setRole(e.target.value)}
                    className="w-4 h-4 accent-[#4F46E5] cursor-pointer"
                  />
                </label>

                {/* Recruiter Option */}
                <label className={`flex items-center justify-between px-4 py-3 rounded-lg border cursor-pointer transition-all ${
                  role === "recruiter" 
                    ? "bg-[#4F46E5]/10 border-[#4F46E5] text-white" 
                    : "bg-[#161824] border-gray-800 text-gray-400 hover:text-gray-200"
                }`}>
                  <span className="text-[14px] font-medium">Recruiter</span>
                  <input
                    type="radio"
                    name="role"
                    value="recruiter"
                    checked={role === "recruiter"}
                    onChange={(e) => setRole(e.target.value)}
                    className="w-4 h-4 accent-[#4F46E5] cursor-pointer"
                  />
                </label>

              </div>
            </div>
          )}

          {/* Submit Auth Request Action Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full mt-2 bg-[#4F46E5] hover:bg-[#4338CA] disabled:bg-[#4F46E5]/50 text-white py-2.5 rounded-lg text-[14px] font-medium tracking-wide transition-all shadow-lg flex items-center justify-center gap-2 cursor-pointer"
          >
            {loading && <AiOutlineLoading3Quarters className="animate-spin text-sm" />}
            {isLogin ? "Sign In" : "Get Started"}
          </button>
        </form>

        {/* Dev Divider Line */}
        <div className="relative flex py-4 items-center">
          <div className="flex-grow border-t border-gray-800"></div>
          <span className="flex-shrink mx-4 text-gray-500 text-xs uppercase tracking-wider">Or continue with</span>
          <div className="flex-grow border-t border-gray-800"></div>
        </div>

        {/* Google Authentication Integration */}
        <button
          onClick={handleGoogleSignIn}
          className="w-full bg-[#161824] hover:bg-[#1E2235] text-gray-200 border border-gray-800 py-2.5 rounded-lg text-[14px] font-medium flex items-center justify-center gap-2 transition-all cursor-pointer"
        >
          <FcGoogle size={18} />
          Google Account
        </button>

        {/* Transitional Toggler Link Footer */}
        <div className="mt-6 text-center text-[13px] text-gray-400">
          {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
          <button
            type="button"
            onClick={() => {
              setIsLogin(!isLogin);
              setError("");
            }}
            className="text-[#6366F1] hover:text-[#818CF8] font-medium ml-1 cursor-pointer transition-colors"
          >
            {isLogin ? "Sign up now" : "Log in here"}
          </button>
        </div>

      </div>
    </div>
  );
}