import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { ShoppingCart, Mail, Lock } from "lucide-react";
import { sign } from "crypto";
import { signInWithEmailAndPassword,onAuthStateChanged } from "firebase/auth";
import { auth } from "../firebaseConfig";
import { signInAnonymously } from "firebase/auth";
export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [checkingAuth, setCheckingAuth] = useState(true);

  // Check if user is already logged in
  useEffect(() => {
    const unsubscribe =
  onAuthStateChanged(auth, (user) => {
      if (user) {
        navigate("/dashboard");
      } else {
        setCheckingAuth(false);
      }});
    return () => unsubscribe();
  }, [navigate]);
  const handleLogin = async(e: React.FormEvent) => {
    e.preventDefault();
    try {
      await signInWithEmailAndPassword(auth, email, password);
    // Simple demo - just navigate to dashboard
      navigate("/dashboard");
  } catch (error) {
      alert("Login failed. Please check your credentials.");
    }
  };
  const handleAnonymousLogin = async() => {
    try {
      await signInAnonymously(auth);
      navigate("/dashboard");
    } catch (error) {
      alert("Anonymous login failed. Please try again.");
    }
  };

  if (checkingAuth) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-foreground/60">Checking authentication...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-blue-50 flex flex-col items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <div className="relative w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-2xl flex items-center justify-center shadow-lg">
              <ShoppingCart className="w-8 h-8 text-white" />
              <div className="absolute -top-1 -right-1 w-6 h-6 bg-yellow-400 rounded-full" />
            </div>
          </div>
          <h1 className="text-2xl font-bold text-foreground mb-2">
            <span className="text-primary">Budgetra</span>
          </h1>
          <p className="text-foreground/60">Welcome back! 👋</p>
        </div>

        {/* Login Form */}
        <form
          onSubmit={handleLogin}
          className="bg-white rounded-2xl shadow-xl p-8 space-y-6"
        >
          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Email
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-3.5 w-5 h-5 text-foreground/40" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your.email@university.edu"
                className="w-full pl-10 pr-4 py-3 border border-border rounded-lg bg-input focus:outline-none focus:ring-2 focus:ring-primary/50"
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Password
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-3.5 w-5 h-5 text-foreground/40" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-10 pr-4 py-3 border border-border rounded-lg bg-input focus:outline-none focus:ring-2 focus:ring-primary/50"
              />
            </div>
          </div>

          {/* Login Button */}
          <button
            type="submit"
            className="w-full py-3 bg-gradient-to-r from-primary to-secondary text-white font-semibold rounded-full hover:shadow-lg transition-all duration-300"
          >
            Login
          </button>

          {/* Create Account Button */}
          <button
            type="button"
            onClick={() => navigate("/signup")}
            className="w-full py-3 bg-muted text-foreground font-semibold rounded-full hover:bg-muted/80 transition-all duration-300"
          >
            Create Account
          </button>

          {/* Continue as Guest */}
          <div className="text-center">
            <button
              type="button"
              onClick={handleAnonymousLogin}
              className="text-primary font-medium hover:underline text-sm"
            >
              Continue as Guest →
            </button>
          </div>
        </form>

        {/* Footer */}
        <p className="text-center text-foreground/60 text-sm mt-8">
          Made with ❤️ for students by JS
        </p>
      </div>
    </div>
  );
}
