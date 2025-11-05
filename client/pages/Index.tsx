import { useNavigate } from "react-router-dom";
import { ShoppingCart } from "lucide-react";

export default function Index() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-blue-50 flex flex-col items-center justify-center px-4 py-12 relative overflow-hidden">
      {/* Floating decorative images */}
      <div className="absolute top-20 left-10 w-32 h-32 rounded-3xl border-4 border-primary/20 bg-gradient-to-br from-primary/10 to-secondary/10 animate-float hidden md:block" />
      <div className="absolute top-40 right-12 w-40 h-40 rounded-3xl border-4 border-secondary/20 bg-gradient-to-bl from-secondary/10 to-accent/10 animate-float-slow hidden md:block" />
      <div className="absolute bottom-32 left-1/4 w-36 h-36 rounded-3xl border-4 border-accent/20 bg-gradient-to-tr from-accent/10 to-primary/10 animate-float" />
      <div className="absolute bottom-16 right-1/4 w-40 h-40 rounded-3xl border-4 border-primary/20 bg-gradient-to-bl from-primary/10 to-secondary/10 animate-float-slow hidden md:block" />

      {/* Main content */}
      <div className="relative z-10 text-center max-w-2xl">
        {/* Logo */}
        <div className="flex justify-center mb-8">
          <div className="relative w-24 h-24 bg-gradient-to-br from-primary to-secondary rounded-3xl flex items-center justify-center shadow-lg animate-pulse-gentle">
            <ShoppingCart className="w-12 h-12 text-white" />
            <div className="absolute -top-1 -right-1 w-8 h-8 bg-yellow-400 rounded-full animate-bounce" />
          </div>
        </div>

        {/* Title */}
        <h1 className="text-5xl md:text-6xl font-bold text-primary mb-4">
          Budgetra
        </h1>

        {/* Subtitle */}
        <p className="text-xl md:text-2xl text-foreground/70 mb-12">
          Small budget, big dreams ✨
        </p>

        {/* CTA Button */}
        <button
          onClick={() => navigate("/login")}
          className="px-8 py-4 bg-gradient-to-r from-primary to-secondary text-white font-semibold rounded-full text-lg hover:shadow-lg hover:scale-105 transition-all duration-300 mb-8"
        >
          Get Started
        </button>

        {/* Continue as guest link */}
        <p className="text-foreground/60">
          Or{" "}
          <button
            onClick={() => navigate("/dashboard")}
            className="text-primary font-semibold hover:underline"
          >
            continue as guest
          </button>
        </p>
      </div>

      {/* Floating particles */}
      <div className="absolute top-1/3 left-1/2 w-2 h-2 bg-primary rounded-full opacity-20 animate-float" />
      <div className="absolute top-1/2 right-1/3 w-1.5 h-1.5 bg-secondary rounded-full opacity-30 animate-float-slow" />
    </div>
  );
}
