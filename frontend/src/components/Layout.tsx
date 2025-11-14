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
        <header className="relative bg-white shadow-md border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-8 py-3 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button onClick={() => navigate("/")}>
                <img src="/bloom_logo.png" alt="bloom" className="h-7 scale-x-[-1]" />
              </button>
              <div className="flex gap-2 ml-4">
                <button
                  data-slot="button"
                  onClick={() => navigate("/")}
                  className="border-blue-600 justify-center whitespace-nowrap text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&amp;_svg]:pointer-events-none [&amp;_svg:not([class*='size-'])]:size-4 shrink-0 [&amp;_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20  aria-invalid:border-destructive h-8 rounded-lg px-3 has-[&gt;svg]:px-2.5 bg-blue-600 hover:bg-blue-700 text-white flex items-center gap-2"
                >
                  <Lightbulb className="h-4 w-4" aria-hidden="true" />
                  Insights
                </button>
                <button
                  data-slot="button"
                  className="border-gray-200 justify-center whitespace-nowrap text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&amp;_svg]:pointer-events-none [&amp;_svg:not([class*='size-'])]:size-4 shrink-0 [&amp;_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20  aria-invalid:border-destructive border bg-background text-foreground hover:bg-accent hover:text-accent-foreground    h-8 rounded-md px-3 has-[&gt;svg]:px-2.5 flex items-center gap-2"
                >
                  <Users className="h-4 w-4" aria-hidden="true" />
                  Students
                </button>
                <button
                  data-slot="button"
                  className="border-gray-200 justify-center whitespace-nowrap text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&amp;_svg]:pointer-events-none [&amp;_svg:not([class*='size-'])]:size-4 shrink-0 [&amp;_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20  aria-invalid:border-destructive border bg-background text-foreground hover:bg-accent hover:text-accent-foreground    h-8 rounded-md px-3 has-[&gt;svg]:px-2.5 flex items-center gap-2"
                >
                  <BookOpen className="h-4 w-4" aria-hidden="true" />
                  Resources
                </button>
              </div>
            </div>
            <button
              className="flex items-center gap-2 hover:bg-gray-100 px-3 py-2 rounded-md transition-colors"
              onClick={() => setDropdownOpen((open) => !open)}
            >
              <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                <span className="text-white">R</span>
              </div>
            </button>
            {dropdownOpen && (
              <div className="absolute right-0 top-12 mt-2 w-48 bg-white border border-gray-200 rounded shadow-lg z-10">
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
        </header>

        <main>
          <Outlet />
        </main>
      </div>
    </div>
  );
}
