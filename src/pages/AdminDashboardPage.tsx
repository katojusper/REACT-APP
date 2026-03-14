import { useNavigate } from "react-router-dom";
import {
  FaChartLine,
  FaClipboardList,
  FaUsers,
  FaExclamationTriangle,
  FaMapMarkerAlt,
  FaShieldAlt,
  FaArrowLeft,
} from "react-icons/fa";
import { motion } from "framer-motion";

const ADMIN_STATS = [
  { label: "Reports Today", value: "—", icon: FaClipboardList, color: "hsl(234 85% 60%)" },
  { label: "Total Reports", value: "—", icon: FaChartLine, color: "hsl(142 71% 45%)" },
  { label: "Users", value: "—", icon: FaUsers, color: "hsl(38 92% 50%)" },
  { label: "Pending Review", value: "—", icon: FaExclamationTriangle, color: "hsl(0 84% 60%)" },
];

const ADMIN_LINKS = [
  { label: "View Reports", route: "/main", icon: FaClipboardList },
  { label: "Police Stations", route: "/search-stations", icon: FaMapMarkerAlt },
  { label: "Back to App", route: "/main", icon: FaShieldAlt },
];

export function AdminDashboardPage() {
  const navigate = useNavigate();

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex items-center gap-3 mb-6">
        <button
          onClick={() => navigate("/main")}
          className="w-9 h-9 rounded-lg flex items-center justify-center bg-white/10 hover:bg-white/20 transition-all text-white/80"
        >
          <FaArrowLeft size={14} />
        </button>
        <div>
          <h1 className="text-xl font-bold text-foreground">Admin Dashboard</h1>
          <p className="text-xs text-muted-foreground">Manage reports and system</p>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
        {ADMIN_STATS.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="rounded-2xl border border-border/50 bg-card p-4"
            >
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center mb-2"
                style={{ background: stat.color }}
              >
                <Icon className="text-white" size={16} />
              </div>
              <p className="text-2xl font-bold text-foreground">{stat.value}</p>
              <p className="text-xs text-muted-foreground">{stat.label}</p>
            </motion.div>
          );
        })}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="rounded-2xl border border-border/50 bg-card p-4"
      >
        <h2 className="font-semibold text-foreground mb-3">Quick Actions</h2>
        <div className="grid gap-2">
          {ADMIN_LINKS.map((link) => {
            const Icon = link.icon;
            return (
              <button
                key={link.label}
                onClick={() => navigate(link.route)}
                className="flex items-center gap-3 p-3 rounded-xl hover:bg-muted/50 transition-all text-left"
              >
                <Icon className="text-muted-foreground" size={16} />
                <span className="text-sm font-medium text-foreground">{link.label}</span>
              </button>
            );
          })}
        </div>
      </motion.div>

      <p className="text-center text-muted-foreground text-xs mt-6">
        Connect to your backend to display real admin data.
      </p>
    </div>
  );
}
