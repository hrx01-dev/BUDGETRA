import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { ShoppingCart, Eye, EyeOff, User } from "lucide-react";
import { createUserWithEmailAndPassword,updateProfile } from "firebase/auth";
import { auth } from "../firebaseConfig";
import { set } from "date-fns";
export default function Signup() {
  const navigate = useNavigate();
  const [Username, setUsername] = useState("");
  const [Email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState(""); 
  const [captchaInput, setCaptchaInput] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  // Generate random CAPTCHA (uppercase only)
  const generateCaptcha = () => {
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
    let captcha = "";
    for (let i = 0; i < 6; i++) {
      captcha += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return captcha;
  };

  const [captchaCode] = useState(generateCaptcha());

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!Username.trim()) {
      newErrors.username = "Username is required";
    } else if (Username.length < 3) {
      newErrors.username = "Username must be at least 3 characters";
    }
    if (!Email.trim()) {
      newErrors.email = "EMAIL is required";
    } else if (Email.length < 5||Email.length>50) {
      newErrors.email = "EMAIL must be at least 5 characters";
    }

    if (!password) {
      newErrors.password = "Password is required";
    } else if (password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    if (!confirmPassword) {
      newErrors.confirmPassword = "Please confirm your password";
    } else if (password !== confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    if (!captchaInput) {
      newErrors.captcha = "Please enter the CAPTCHA";
    } else if (captchaInput.toUpperCase() !== captchaCode.toUpperCase()) {
      newErrors.captcha = "CAPTCHA is incorrect";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSignup = async(e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});
    setSuccess("");
    setLoading(true);
    if (validateForm()) {
      try{
        const userCredential = await createUserWithEmailAndPassword(
          auth,
          Email,
          password
        );
        const user = userCredential.user;
        await updateProfile(user, { displayName: Username } );
        setSuccess("Signup successful! Redirecting to dashboard...");
        navigate("/dashboard");
      } catch (error:any) {
        setErrors({ general: error.message });
      } finally {
        setLoading(false);
      }

      // Signup successful - navigate to dashboard
      
    }else {
      setLoading(false);
    }
  };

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
            <span className="text-primary">Create Account</span>
          </h1>
          <p className="text-foreground/60">Join Budgetra today 🚀</p>
        </div>

        {/* Signup Form */}
        <form
          onSubmit={handleSignup}
          className="bg-white rounded-2xl shadow-xl p-8 space-y-6"
        >
          {/* Username */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Choose Username
            </label>
            <input
              type="text"
              value={Username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Choose a username"
              className={`w-full px-4 py-3 border rounded-lg bg-input focus:outline-none focus:ring-2 focus:ring-primary/50 ${
                errors.username ? "border-destructive" : "border-border"
              }`}
            />
            {errors.username && (
              <p className="text-sm text-destructive mt-1">{errors.username}</p>
            )}
          </div>
          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Email Address
            </label>
            <input
              type="email"
              value={Email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="enter your email"
              className={`w-full px-4 py-3 border rounded-lg bg-input focus:outline-none focus:ring-2 focus:ring-primary/50 ${
                errors.email ? "border-destructive" : "border-border"
              }`}
            />
            {errors.email && (
              <p className="text-sm text-destructive mt-1">{errors.email}</p>
            )}
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Set Password
            </label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter a strong password"
                className={`w-full px-4 py-3 pr-10 border rounded-lg bg-input focus:outline-none focus:ring-2 focus:ring-primary/50 ${
                  errors.password ? "border-destructive" : "border-border"
                }`}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-3.5 text-foreground/40 hover:text-foreground"
              >
                {showPassword ? (
                  <EyeOff className="w-5 h-5" />
                ) : (
                  <Eye className="w-5 h-5" />
                )}
              </button>
            </div>
            {errors.password && (
              <p className="text-sm text-destructive mt-1">{errors.password}</p>
            )}
          </div>

          {/* Confirm Password */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Confirm Password
            </label>
            <div className="relative">
              <input
                type={showConfirmPassword ? "text" : "password"}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Re-enter your password"
                className={`w-full px-4 py-3 pr-10 border rounded-lg bg-input focus:outline-none focus:ring-2 focus:ring-primary/50 ${
                  errors.confirmPassword
                    ? "border-destructive"
                    : "border-border"
                }`}
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute right-3 top-3.5 text-foreground/40 hover:text-foreground"
              >
                {showConfirmPassword ? (
                  <EyeOff className="w-5 h-5" />
                ) : (
                  <Eye className="w-5 h-5" />
                )}
              </button>
            </div>
            {errors.confirmPassword && (
              <p className="text-sm text-destructive mt-1">
                {errors.confirmPassword}
              </p>
            )}
          </div>

          {/* CAPTCHA Section */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-3">
              Verify you're human
            </label>

            {/* CAPTCHA Box */}
            <div className="border-2 border-dashed border-primary/30 rounded-lg p-4 mb-4 bg-muted/30 flex items-center justify-center">
              <div className="text-center">
                <p className="text-xs text-foreground/60 mb-2">CAPTCHA Code</p>
                <p
                  className="text-3xl font-bold text-primary tracking-widest select-none"
                  style={{
                    fontFamily: "monospace",
                    letterSpacing: "0.5rem",
                    textShadow:
                      "2px 2px 4px rgba(0,0,0,0.1), -2px 2px 4px rgba(0,0,0,0.1)",
                  }}
                >
                  {captchaCode}
                </p>
              </div>
            </div>

            {/* CAPTCHA Input */}
            <input
              type="text"
              value={captchaInput}
              onChange={(e) => setCaptchaInput(e.target.value.toUpperCase())}
              placeholder="Enter the code above"
              maxLength={6}
              className={`w-full px-4 py-3 border rounded-lg bg-input focus:outline-none focus:ring-2 focus:ring-primary/50 ${
                errors.captcha ? "border-destructive" : "border-border"
              }`}
            />
            {errors.captcha && (
              <p className="text-sm text-destructive mt-1">{errors.captcha}</p>
            )}
          </div>

          {/* Sign Up Button */}
          <button
            type="submit"
            className="w-full py-3 bg-gradient-to-r from-primary to-secondary text-white font-semibold rounded-full hover:shadow-lg transition-all duration-300"
          >
            Create Account
          </button>

          {/* Login Link */}
          <div className="text-center">
            <p className="text-foreground/60 text-sm">
              Already have an account?{" "}
              <button
                type="button"
                onClick={() => navigate("/login")}
                className="text-primary font-semibold hover:underline"
              >
                Log in
              </button>
            </p>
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
