import { NavLink } from "react-router-dom";
import { Brain, Trophy, BarChart3, Upload, Sparkles } from "lucide-react";

const navItems = [
  { name: "Tutor", path: "/tutor", icon: Brain },
  { name: "Quiz", path: "/quiz", icon: Trophy },
  { name: "Dashboard", path: "/dashboard", icon: BarChart3 },
  { name: "Upload", path: "/upload", icon: Upload },
];

export default function Navbar() {
  return (
    <nav className="bg-white/90 backdrop-blur-lg shadow-xl border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg">
            <Sparkles className="w-9 h-9 text-white" />
          </div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
            EduLift AI Pro
          </h1>
        </div>

        <div className="flex gap-4">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.name}
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-8 py-4 rounded-2xl font-bold text-lg transition-all shadow-md ${
                    isActive
                      ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-2xl scale-105"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200 hover:shadow-lg"
                  }`
                }
              >
                <Icon className="w-6 h-6" />
                {item.name}
              </NavLink>
            );
          })}
        </div>
      </div>
    </nav>
  );
}