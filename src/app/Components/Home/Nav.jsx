"use client";

import Link from "next/link";
import { useSession, signOut } from "@/lib/auth-client"; 
import Image from "next/image";

const Nav = () => {
  // 1. Fetch the real-time session data from Better Auth
  const { data: sessionData, isPending } = useSession();

  // 2. Explicitly safeguard the user session object mapping
  const sessionUser = sessionData?.user || null;

  // 3. Handle the real-time logout workflow
  const handleLogout = async () => {
    try {
      await signOut({
        fetchOptions: {
          onSuccess: () => {
            window.location.reload(); // Hard refreshes to clear local caches immediately
          },
        },
      });
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  return (
    <nav className="w-full bg-[#0B0C10] text-gray-300 border-b border-gray-800/40 sticky top-0 z-50 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        
        {/* Logo - Matching hireloop brand styling */}
        <Link href="/" className="flex items-center gap-1 text-2xl font-bold tracking-tight">
          <span className="text-[#3B82F6]">hire</span>
          <span className="text-[#F97316] relative flex items-center">
            l
            {/* Custom stylized double 'o' loop */}
            <span className="inline-block w-3 h-3 rounded-full border-[3px] border-[#F97316] mx-[1px]"></span>
            <span className="inline-block w-3 h-3 rounded-full border-[3px] border-[#F97316] mx-[1px]"></span>
            p
          </span>
        </Link>

        {/* Navigation Links & Auth Actions */}
        <div className="flex items-center gap-10">
          <div className="hidden md:flex items-center gap-8 text-[14px] font-medium tracking-wide text-gray-400">
            <Link href="/browse-jobs" className="hover:text-white transition-colors">
              Browse Jobs
            </Link>
            <Link href="/company" className="hover:text-white transition-colors">
              Company
            </Link>
            <Link href="/pricing" className="hover:text-white transition-colors">
              Pricing
            </Link>
          </div>

          {/* Dynamic Session State Border Separator */}
          <div className="flex items-center gap-5 border-l border-gray-800 pl-8 h-6">
            {/* Prevent layout shift or flashing buttons while data resolves */}
            {isPending ? (
              <div className="w-8 h-8 rounded-full bg-gray-800 animate-pulse" />
            ) : sessionUser ? (
              <div className="flex items-center gap-4">
                {/* User Profile Avatar Frame */}
                <div className="relative group cursor-pointer">
                  <div className="w-9 h-9 rounded-full overflow-hidden border-2 border-gray-700 group-hover:border-[#3B82F6] transition-all relative bg-gray-800 flex items-center justify-center">
                    {sessionUser.image ? (
                      /* 👤 Standard HTML img tag entirely skips next.config image host errors */
                      <Image
                        src={sessionUser.image}
                        alt={sessionUser.name || "User profile"}
                        className="object-cover w-full h-full"
                        loading="lazy"
                      />
                    ) : (
                      /* Fallback Initial Placeholder if avatar string is empty */
                      <div className="w-full h-full flex items-center justify-center text-xs font-bold text-gray-400 bg-gray-800 uppercase select-none">
                        {sessionUser.name ? sessionUser.name.charAt(0) : "U"}
                      </div>
                    )}
                  </div>
                  
                  {/* Tooltip for User Name & Role badge */}
                  <span className="absolute -bottom-10 left-1/2 -translate-x-1/2 bg-gray-900 text-[11px] px-2 py-1 rounded border border-gray-800 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap text-gray-300 pointer-events-none flex flex-col items-center z-50">
                    <span className="font-medium">{sessionUser.name || "Account"}</span>
                    <span className="text-[9px] text-[#818CF8] capitalize font-bold tracking-wider">{sessionUser.role || "User"}</span>
                  </span>
                </div>

                {/* Logout Button */}
                <button
                  onClick={handleLogout}
                  className="text-[14px] font-medium text-gray-400 hover:text-red-400 transition-colors cursor-pointer bg-transparent border-none outline-none"
                >
                  Log out
                </button>
              </div>
            ) : (
              <>
                {/* Sign In Link styling from Figma */}
                <Link 
                  href="/Signup" 
                  className="text-[14px] font-medium text-[#6366F1] hover:text-[#818CF8] transition-colors"
                >
                  Sign In
                </Link>

                {/* Get Started Button */}
                <Link
                  href="/Signup"
                  className="bg-[#4F46E5] hover:bg-[#4338CA] text-white px-5 py-2.5 rounded-lg text-[14px] font-medium tracking-wide shadow-lg shadow-indigo-600/20 transition-all transform active:scale-95"
                >
                  Get Started
                </Link>
              </>
            )}
          </div>
        </div>

      </div>
    </nav>
  );
};

export default Nav;