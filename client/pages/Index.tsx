import { useNavigate } from "react-router-dom";
import { ShoppingCart } from "lucide-react";
import { useState } from "react";
import TypingAnimation from "../components/TypingAnimation";
import { signInAnonymously } from "firebase/auth";
import { auth } from "../firebaseConfig";
export default function Index() {
  const navigate = useNavigate();
  const [startTaglineAnimation, setStartTaglineAnimation] = useState(false);
  const handleAnonymousLogin = async() => {
    try {
      await signInAnonymously(auth);
      navigate("/dashboard");
    } catch (error) {
      alert("Anonymous login failed. Please try again.");
    } };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-blue-50 flex flex-col items-center justify-center px-4 py-12 relative overflow-hidden">
      {/* Floating decorative person images */}
      <div className="absolute top-10 left-8 w-32 h-32 rounded-3xl border-4 border-white shadow-lg overflow-hidden animate-float hidden md:block">
        <img
          src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop"
          alt="Person 1"
          className="w-full h-full object-cover"
        />
      </div>
      <div className="absolute top-32 right-16 w-40 h-40 rounded-3xl border-4 border-white shadow-lg overflow-hidden animate-float-slow hidden md:block">
        <img
          src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=250&h=250&fit=crop"
          alt="Person 2"
          className="w-full h-full object-cover"
        />
      </div>
      <div className="absolute bottom-32 left-12 w-36 h-36 rounded-3xl border-4 border-white shadow-lg overflow-hidden animate-float hidden md:block">
        <img
          src="https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=200&h=200&fit=crop"
          alt="Student managing budget"
          className="w-full h-full object-cover"
        />
      </div>
      <div className="absolute bottom-20 right-8 w-40 h-40 rounded-3xl border-4 border-white shadow-lg overflow-hidden animate-float-slow hidden md:block">
        <img
          src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=250&h=250&fit=crop"
          alt="Student with laptop tracking expenses"
          className="w-full h-full object-cover"
        />
      </div>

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
        <h1 className="text-5xl md:text-6xl font-bold text-primary mb-4 min-h-20">
          <TypingAnimation
            text="Budgetra"
            speed={80}
            onComplete={() => setStartTaglineAnimation(true)}
          />
        </h1>

        {/* Subtitle */}
        {startTaglineAnimation && (
          <p className="text-xl md:text-2xl text-foreground/70 mb-12 min-h-10">
            <TypingAnimation text="Small budget, big dreams ✨" speed={50} />
          </p>
        )}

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
            onClick={handleAnonymousLogin}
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
