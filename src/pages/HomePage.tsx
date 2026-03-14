import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { FaShieldAlt, FaArrowRight, FaUser, FaGavel, FaHandsHelping } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import { useAuth } from "@/contexts/AuthContext";
import { backendAuth } from "@/config/backendAuth";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "@/hooks/use-toast";
import { useLang } from "@/contexts/LanguageContext";

export function HomePage() {
  const navigate = useNavigate();
  const { user, loading } = useAuth();
  const { t } = useLang();
  const [authTab, setAuthTab] = useState<"explore" | "signin" | "google">("explore");
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [authLoading, setAuthLoading] = useState(false);

  const handleGoogleSignIn = async () => {
    setAuthLoading(true);
    try {
      const result = await backendAuth.auth.signInWithOAuth("google", {
        redirect_uri: window.location.origin + "/main",
      });
      if (result.error) {
        toast({ title: "Error", description: String(result.error), variant: "destructive" });
      }
    } catch (e) {
      toast({ title: "Error", description: "Failed to sign in with Google", variant: "destructive" });
    }
    setAuthLoading(false);
  };

  const handleEmailAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) return;
    setAuthLoading(true);
    if (isSignUp) {
      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: { emailRedirectTo: window.location.origin + "/main" },
      });
      if (error) {
        toast({ title: "Error", description: error.message, variant: "destructive" });
      } else {
        toast({ title: "Check your email", description: "We sent a confirmation link." });
      }
    } else {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) {
        toast({ title: "Error", description: error.message, variant: "destructive" });
      } else {
        navigate("/main");
      }
    }
    setAuthLoading(false);
  };


  return (
    <div className="min-h-screen min-w-full flex flex-col items-center justify-center p-4 relative overflow-hidden">
      <div className="fixed inset-0 -z-10 animate-gradient-rbw" />
      {/* Subtle grid */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: "32px 32px",
        }}
      />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 w-full max-w-md"
      >
        {/* Hero */}
        <div className="text-center mb-8">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
            className="w-20 h-20 mx-auto rounded-2xl flex items-center justify-center mb-6 shadow-2xl"
            style={{
              background: "linear-gradient(135deg, hsl(234 85% 60%) 0%, hsl(280 70% 55%) 100%)",
              boxShadow: "0 0 40px hsl(234 85% 60% / 0.4)",
            }}
          >
            <FaShieldAlt className="text-white text-3xl" />
          </motion.div>
          <h1 className="text-3xl md:text-4xl font-bold text-white tracking-tight">
            ReportCrime <span className="text-primary">Uganda</span>
          </h1>
          <p className="text-white/60 text-sm mt-2 max-w-xs mx-auto">
            Your safety companion. Report crimes, find help, know your rights.
          </p>
        </div>

        {/* Quick feature pills */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="flex flex-wrap justify-center gap-2 mb-8"
        >
          {[
            { icon: FaGavel, label: "Report" },
            { icon: FaHandsHelping, label: "Get Help" },
          ].map((item, i) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className="flex items-center gap-2 px-4 py-2 rounded-full bg-black/20 border border-white/20 text-white/90 text-xs backdrop-blur-sm"
              >
                <Icon size={12} />
                {item.label}
              </div>
            );
          })}
        </motion.div>

        {/* Card wrapper for contrast on gradient */}
        <div
          className="rounded-2xl p-6 mb-4 border border-white/20 backdrop-blur-xl"
          style={{
            background: "linear-gradient(145deg, rgba(15,23,42,0.75) 0%, rgba(30,41,59,0.8) 100%)",
            boxShadow: "0 20px 40px -12px rgba(0,0,0,0.4)",
          }}
        >
          {/* Tabs: Explore | Sign In | Continue with Google */}
          <div className="flex rounded-xl bg-black/30 border border-white/20 p-1 mb-6">
            <button
              onClick={() => setAuthTab("explore")}
              className={`flex-1 py-2.5 rounded-lg text-sm font-medium transition-all ${
                authTab === "explore" ? "bg-white/20 text-white shadow" : "text-white/70 hover:text-white/90"
              }`}
            >
              Explore
            </button>
            <button
              onClick={() => setAuthTab("signin")}
              className={`flex-1 py-2.5 rounded-lg text-sm font-medium transition-all ${
                authTab === "signin" ? "bg-white/20 text-white shadow" : "text-white/70 hover:text-white/90"
              }`}
            >
              Sign In
            </button>
            <button
              onClick={() => setAuthTab("google")}
              className={`flex-1 py-2.5 rounded-lg text-sm font-medium transition-all flex items-center justify-center gap-1.5 ${
                authTab === "google" ? "bg-white/20 text-white shadow" : "text-white/70 hover:text-white/90"
              }`}
            >
              <FcGoogle size={16} />
              Google
            </button>
          </div>

        <AnimatePresence mode="wait">
          {authTab === "google" ? (
            <motion.div
              key="google"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-4"
            >
              <p className="text-center text-white/70 text-sm mb-4">Sign in with your Google account</p>
              <button
                onClick={handleGoogleSignIn}
                disabled={authLoading}
                className="w-full flex items-center justify-center gap-3 py-4 rounded-2xl bg-white text-gray-800 font-semibold text-sm hover:bg-gray-50 transition-all disabled:opacity-50 shadow-lg"
              >
                <FcGoogle size={24} />
                {t("continueWithGoogle")}
              </button>
              <p className="text-center text-white/40 text-xs">
                <button onClick={() => setAuthTab("signin")} className="text-primary underline">
                  Use email instead
                </button>
              </p>
            </motion.div>
          ) : authTab === "explore" ? (
            <motion.div
              key="explore"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-4"
            >
              <motion.button
                onClick={() => navigate("/main")}
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-4 rounded-2xl font-bold text-white flex items-center justify-center gap-2 shadow-lg"
                style={{
                  background: "linear-gradient(135deg, hsl(234 85% 58%) 0%, hsl(270 65% 52%) 100%)",
                  boxShadow: "0 8px 32px hsl(234 85% 50% / 0.35)",
                }}
              >
                Get Started <FaArrowRight size={14} />
              </motion.button>
              <p className="text-center text-white/40 text-xs">
                Browse anonymously or{" "}
                <button onClick={() => setAuthTab("signin")} className="text-primary underline">
                  sign in
                </button>
                {" / "}
                <button onClick={() => setAuthTab("google")} className="text-primary underline">
                  Google
                </button>{" "}
                to save your reports.
              </p>
            </motion.div>
          ) : (
            <motion.div
              key="signin"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-4"
            >
              <button
                onClick={handleGoogleSignIn}
                disabled={authLoading}
                className="w-full flex items-center justify-center gap-3 py-3 rounded-xl bg-white text-gray-800 font-semibold text-sm hover:bg-gray-50 transition-all disabled:opacity-50"
              >
                <FcGoogle size={20} />
                {t("continueWithGoogle")}
              </button>

              <div className="flex items-center gap-3">
                <div className="flex-1 h-px bg-white/10" />
                <span className="text-white/30 text-xs">OR</span>
                <div className="flex-1 h-px bg-white/10" />
              </div>

              <form onSubmit={handleEmailAuth} className="space-y-3">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={t("email")}
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm placeholder:text-white/30 focus:outline-none focus:border-primary/50"
                />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder={t("password")}
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm placeholder:text-white/30 focus:outline-none focus:border-primary/50"
                />
                <button
                  type="submit"
                  disabled={authLoading}
                  className="w-full py-3 rounded-xl text-sm font-bold text-white disabled:opacity-50"
                  style={{
                    background: "linear-gradient(135deg, hsl(234 85% 58%) 0%, hsl(270 65% 52%) 100%)",
                  }}
                >
                  {authLoading ? "..." : isSignUp ? t("createAccount") : t("signIn")}
                </button>
              </form>

              <p className="text-center text-white/40 text-xs">
                {isSignUp ? "Already have an account?" : "Don't have an account?"}{" "}
                <button onClick={() => setIsSignUp(!isSignUp)} className="text-primary underline">
                  {isSignUp ? t("signIn") : t("createAccount")}
                </button>
              </p>
            </motion.div>
          )}
        </AnimatePresence>
        </div>

        {user && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center text-green-400/80 text-xs mt-4"
          >
            Signed in as {user.email}
          </motion.p>
        )}
      </motion.div>
    </div>
  );
}
