import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaShieldAlt, FaEnvelope, FaLock } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import { motion, AnimatePresence } from "framer-motion";
import { supabase } from "@/integrations/supabase/client";
import { backendAuth } from "@/config/backendAuth";
import { toast } from "@/hooks/use-toast";
import { useLang } from "@/contexts/LanguageContext";

export function AuthPage() {
  const navigate = useNavigate();
  const { t } = useLang();
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleGoogleSignIn = async () => {
    setLoading(true);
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
    setLoading(false);
  };

  const handleEmailAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) return;
    setLoading(true);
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
    setLoading(false);
  };

  return (
    <div className="min-h-screen min-w-full flex items-center justify-center p-4 relative overflow-hidden">
      <div className="fixed inset-0 -z-10 animate-gradient-rbw" />
      {/* Animated orbs */}
      <motion.div
        className="absolute w-80 h-80 rounded-full opacity-20 blur-3xl"
        style={{ background: "hsl(234 85% 60%)", top: "10%", left: "10%" }}
        animate={{ scale: [1, 1.2, 1], opacity: [0.15, 0.25, 0.15] }}
        transition={{ duration: 4, repeat: Infinity }}
      />
      <motion.div
        className="absolute w-64 h-64 rounded-full opacity-20 blur-3xl"
        style={{ background: "hsl(280 70% 55%)", bottom: "20%", right: "10%" }}
        animate={{ scale: [1.2, 1, 1.2], opacity: [0.2, 0.15, 0.2] }}
        transition={{ duration: 5, repeat: Infinity }}
      />

      {/* Grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.15) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.15) 1px, transparent 1px)`,
          backgroundSize: "40px 40px",
        }}
      />

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
        className="relative z-10 w-full max-w-[400px]"
      >
        <div
          className="rounded-3xl p-8 shadow-2xl border border-white/20 backdrop-blur-xl"
          style={{
            background: "linear-gradient(145deg, rgba(15,23,42,0.85) 0%, rgba(30,41,59,0.9) 100%)",
            boxShadow: "0 25px 50px -12px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.1)",
          }}
        >
          {/* Logo */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
            className="text-center mb-8"
          >
            <motion.div
              className="w-18 h-18 mx-auto rounded-2xl flex items-center justify-center mb-5"
              style={{
                background: "linear-gradient(135deg, hsl(234 85% 58%) 0%, hsl(280 70% 52%) 100%)",
                boxShadow: "0 0 30px hsl(234 85% 50% / 0.4)",
                width: 72,
                height: 72,
              }}
              whileHover={{ scale: 1.05, rotate: 2 }}
              transition={{ type: "spring", stiffness: 400 }}
            >
              <FaShieldAlt className="text-white text-2xl" />
            </motion.div>
            <h1 className="text-2xl font-bold text-white tracking-tight">ReportCrime Uganda</h1>
            <p className="text-white/50 text-sm mt-1">{isSignUp ? t("createAccount") : t("welcomeBack")}</p>
          </motion.div>

          {/* Google */}
          <motion.button
            onClick={handleGoogleSignIn}
            disabled={loading}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            whileHover={{ scale: 1.02, y: -1 }}
            whileTap={{ scale: 0.98 }}
            className="w-full flex items-center justify-center gap-3 py-3.5 rounded-2xl bg-white/95 text-gray-800 font-semibold text-sm hover:bg-white transition-all disabled:opacity-50 mb-6 shadow-lg"
          >
            <FcGoogle size={22} />
            {t("continueWithGoogle")}
          </motion.button>

          <div className="flex items-center gap-3 mb-6">
            <div className="flex-1 h-px bg-white/15" />
            <span className="text-white/40 text-xs font-medium">OR</span>
            <div className="flex-1 h-px bg-white/15" />
          </div>

          {/* Email form */}
          <form onSubmit={handleEmailAuth} className="space-y-4">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="relative"
            >
              <FaEnvelope
                className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40"
                size={16}
              />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t("email")}
                className="w-full pl-12 pr-4 py-3.5 rounded-2xl bg-white/5 border border-white/15 text-white text-sm placeholder:text-white/35 focus:outline-none focus:border-primary/60 focus:ring-2 focus:ring-primary/20 transition-all"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45 }}
              className="relative"
            >
              <FaLock
                className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40"
                size={16}
              />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder={t("password")}
                className="w-full pl-12 pr-4 py-3.5 rounded-2xl bg-white/5 border border-white/15 text-white text-sm placeholder:text-white/35 focus:outline-none focus:border-primary/60 focus:ring-2 focus:ring-primary/20 transition-all"
              />
            </motion.div>
            <motion.button
              type="submit"
              disabled={loading}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              whileHover={{ scale: 1.01, y: -1 }}
              whileTap={{ scale: 0.99 }}
              className="w-full py-3.5 rounded-2xl text-sm font-bold text-white disabled:opacity-50 shadow-lg"
              style={{
                background: "linear-gradient(135deg, hsl(234 85% 58%) 0%, hsl(270 65% 52%) 100%)",
                boxShadow: "0 4px 20px hsl(234 85% 50% / 0.35)",
              }}
            >
              {loading ? "..." : isSignUp ? t("createAccount") : t("signIn")}
            </motion.button>
          </form>

          <AnimatePresence mode="wait">
            <motion.p
              key={isSignUp ? "signup" : "signin"}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-center text-white/45 text-xs mt-5"
            >
              {isSignUp ? "Already have an account?" : "Don't have an account?"}{" "}
              <button
                onClick={() => setIsSignUp(!isSignUp)}
                className="text-primary font-medium hover:underline"
              >
                {isSignUp ? t("signIn") : t("createAccount")}
              </button>
            </motion.p>
          </AnimatePresence>
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="text-center text-white/30 text-xs mt-6"
        >
          <button onClick={() => navigate("/home")} className="hover:text-white/50 transition-colors">
            ← Back to home
          </button>
        </motion.p>
      </motion.div>
    </div>
  );
}
