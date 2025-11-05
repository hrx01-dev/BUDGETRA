import { useNavigate } from "react-router-dom";

export default function Signup() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-blue-50 flex flex-col items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-2xl shadow-xl p-12 text-center">
          <h1 className="text-2xl font-bold text-foreground mb-2">
            Create Account
          </h1>
          <p className="text-foreground/60 mb-8">
            Tell us more about what you'd like to build here...
          </p>
          <button
            onClick={() => navigate("/login")}
            className="w-full py-3 bg-primary text-white font-semibold rounded-full hover:shadow-lg transition-all duration-300"
          >
            Back to Login
          </button>
        </div>
      </div>
    </div>
  );
}
