import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, ArrowRight, Loader2, Eye, EyeOff } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "@/components/ui/sonner";

export default function AuthPage() {
  const [mode, setMode] = useState<"signin" | "signup" | "magic">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [magicSent, setMagicSent] = useState(false);

  const handleEmailAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (mode === "magic") {
        const { error } = await supabase.auth.signInWithOtp({
          email,
          options: { emailRedirectTo: window.location.origin },
        });
        if (error) throw error;
        setMagicSent(true);
        toast("Magic link sent! ✨", { description: "Check your inbox, bestie" });
      } else if (mode === "signup") {
        const { error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            emailRedirectTo: window.location.origin,
            data: { full_name: name || email.split("@")[0] },
          },
        });
        if (error) throw error;
        toast("Welcome to the inner circle! 🎉", {
          description: "Check your email to verify your account",
        });
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
      }
    } catch (err: any) {
      toast("Oops! Something went wrong 😅", { description: err.message });
    } finally {
      setLoading(false);
    }
  };

  if (magicSent) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center px-6 text-center">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="text-7xl mb-6"
        >
          ✉️
        </motion.div>
        <h1 className="font-serif text-3xl font-bold text-foreground mb-2">Check your inbox!</h1>
        <p className="text-muted-foreground text-sm max-w-xs">
          We sent a magic link to <span className="font-semibold text-foreground">{email}</span>.
          Click it to jump right in.
        </p>
        <button
          onClick={() => setMagicSent(false)}
          className="mt-8 text-primary text-sm font-semibold"
        >
          Use a different email
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Hero */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 pt-12 pb-6">
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="text-center mb-8"
        >
          <div className="text-6xl mb-4">🍽️</div>
          <h1 className="font-serif text-4xl font-bold text-foreground mb-2">Headie</h1>
          <p className="text-muted-foreground text-sm max-w-[260px] mx-auto">
            Your food-obsessed bestie. Never eat a bad meal again.
          </p>
        </motion.div>

        <motion.form
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1 }}
          onSubmit={handleEmailAuth}
          className="w-full max-w-sm space-y-3"
        >
          <AnimatePresence mode="wait">
            {mode === "signup" && (
              <motion.div
                key="name"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
              >
                <input
                  type="text"
                  placeholder="What should we call you?"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-secondary rounded-2xl px-4 py-3.5 text-sm text-foreground placeholder:text-muted-foreground outline-none focus:ring-2 focus:ring-primary/30"
                />
              </motion.div>
            )}
          </AnimatePresence>

          <div className="relative">
            <Mail size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input
              type="email"
              required
              placeholder="Your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-secondary rounded-2xl pl-10 pr-4 py-3.5 text-sm text-foreground placeholder:text-muted-foreground outline-none focus:ring-2 focus:ring-primary/30"
            />
          </div>

          {mode !== "magic" && (
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                required
                minLength={6}
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-secondary rounded-2xl px-4 py-3.5 text-sm text-foreground placeholder:text-muted-foreground outline-none focus:ring-2 focus:ring-primary/30 pr-10"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground"
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          )}

          <motion.button
            whileTap={{ scale: 0.97 }}
            type="submit"
            disabled={loading}
            className="w-full headie-gradient text-primary-foreground rounded-2xl py-3.5 font-semibold text-sm shadow-glow flex items-center justify-center gap-2 disabled:opacity-60"
          >
            {loading ? (
              <Loader2 size={18} className="animate-spin" />
            ) : (
              <>
                {mode === "magic"
                  ? "Send Magic Link ✨"
                  : mode === "signup"
                  ? "Join the Inner Circle 🎉"
                  : "Welcome Back 👋"}
                <ArrowRight size={16} />
              </>
            )}
          </motion.button>
        </motion.form>

        {/* Mode toggles */}
        <div className="mt-6 space-y-2 text-center">
          {mode === "signin" && (
            <>
              <button
                onClick={() => setMode("magic")}
                className="text-primary text-xs font-semibold block mx-auto"
              >
                Use Magic Link instead
              </button>
              <p className="text-muted-foreground text-xs">
                New here?{" "}
                <button onClick={() => setMode("signup")} className="text-primary font-semibold">
                  Create an account
                </button>
              </p>
            </>
          )}
          {mode === "signup" && (
            <p className="text-muted-foreground text-xs">
              Already in the club?{" "}
              <button onClick={() => setMode("signin")} className="text-primary font-semibold">
                Sign in
              </button>
            </p>
          )}
          {mode === "magic" && (
            <button
              onClick={() => setMode("signin")}
              className="text-muted-foreground text-xs"
            >
              Back to password sign in
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
