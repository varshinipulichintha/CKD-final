import { Link, useLocation } from "react-router-dom";
import { Activity, Stethoscope, UserRound, AlertTriangle, Home } from "lucide-react";

const Navigation = () => {
  const location = useLocation();

  const navItems = [
    { to: "/", label: "Home", icon: Home },
    { to: "/doctor", label: "Doctor's Info", icon: Stethoscope },
    { to: "/technician", label: "Technician Portal", icon: UserRound },
    { to: "/Monitoring", label: "Dialysis Monitoring", icon: Activity },
    { to: "/alert", label: "Alert Monitoring", icon: AlertTriangle },
  ];

  return (
    <nav className="border-b bg-white shadow">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">

          {/* Logo */}
          <div className="flex items-center gap-2">
            <Activity className="h-8 w-8 text-teal-600" />
            <span className="text-xl font-bold text-teal-600">
              CKD Decision Support
            </span>
          </div>

          {/* Menu */}
          <div className="flex items-center gap-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.to;

              return (
                <Link key={item.to} to={item.to}>
                  <button
                    className={`flex items-center gap-2 px-3 py-2 rounded-lg transition ${
                      isActive
                        ? "bg-teal-600 text-white"
                        : "text-gray-600 hover:bg-teal-100"
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    {item.label}
                  </button>
                </Link>
              );
            })}
          </div>

        </div>
      </div>
    </nav>
  );
};

export default Navigation;