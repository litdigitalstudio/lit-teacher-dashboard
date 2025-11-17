import { Outlet } from "react-router";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { LogOut, Lightbulb, Users, BookOpen } from "lucide-react";
import { useClientConfig } from "../context/useClientConfig";

export default function Layout() {
  const navigate = useNavigate();
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const { setJwt } = useClientConfig();

  function handleLogout() {
    setJwt(null); // Clear JWT and session
    window.location.href = "/login"; // Redirect to login page
  }

  return (
    <div className="min-h-screen bg-white">
      <div className="min-h-screen bg-[var(--color-palette-bg-warm)]">
        <header className="fixed top-0 w-full z-50 bg-white shadow-md border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-8 py-3 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button onClick={() => navigate("/")}>
                <img src="/bloom-logo.png" alt="bloom" className="h-7" />
              </button>
              <div className="flex gap-2 ml-4">
                <button
                  data-slot="button"
                  onClick={() => navigate("/")}
                  className="border-blue-600 justify-center whitespace-nowrap text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20  aria-invalid:border-destructive h-8 rounded-lg px-3 has-[>svg]:px-2.5 bg-blue-600 hover:bg-blue-700 text-white flex items-center gap-2"
                >
                  <Lightbulb className="h-4 w-4" aria-hidden="true" />
                  Insights
                </button>
                <button
                  data-slot="button"
                  className="border-gray-200 justify-center whitespace-nowrap text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20  aria-invalid:border-destructive border bg-background text-foreground hover:bg-accent hover:text-accent-foreground    h-8 rounded-md px-3 has-[>svg]:px-2.5 flex items-center gap-2"
                >
                  <Users className="h-4 w-4" aria-hidden="true" />
                  Students
                </button>
                <button
                  data-slot="button"
                  className="border-gray-200 justify-center whitespace-nowrap text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20  aria-invalid:border-destructive border bg-background text-foreground hover:bg-accent hover:text-accent-foreground    h-8 rounded-md px-3 has-[>svg]:px-2.5 flex items-center gap-2"
                >
                  <BookOpen className="h-4 w-4" aria-hidden="true" />
                  Resources
                </button>
              </div>
            </div>
            <div className="relative">
              <button
                className="flex items-center gap-2 hover:bg-gray-100 px-3 py-2 rounded-md transition-colors"
                onClick={() => setDropdownOpen((open) => !open)}
              >
                <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                  <span className="text-white">R</span>
                </div>
              </button>
              {dropdownOpen && (
                <div className="absolute right-0 top-full mt-2 w-48 bg-white border border-gray-200 rounded shadow-lg z-10">
                  <ul className="py-1">
                    <li>
                      <button
                        className="w-full text-left px-4 py-2 hover:bg-gray-100 text-gray-700 cursor-pointer flex items-center gap-2"
                        onClick={handleLogout}
                      >
                        <LogOut className="h-4 w-4" />
                        Logout
                      </button>
                    </li>
                  </ul>
                </div>
              )}
            </div>
          </div>
        </header>

        <main>
          <Outlet />
        </main>

        <footer className="border-t border-gray-200 bg-white py-6 mt-12">
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex items-center justify-between">
              <p className="text-sm text-gray-600 italic text-[12px]">
                Copyright &copy; Lit, a program of Array Education, 2025, all rights reserved.
              </p>
              <img src="/lit-logo.png" alt="Lit Logo" className="h-8" />
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
