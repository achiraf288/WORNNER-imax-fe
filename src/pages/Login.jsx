import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [agreeToTerms, setAgreeToTerms] = useState(false);

  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    const stored = localStorage.getItem("userCredentials");

    if (!stored) {
      alert("No registered user found. Please register first.");
      return;
    }

    const savedUser = JSON.parse(stored);
    if (email === savedUser.email && password === savedUser.password) {
      // Save current user session with complete data
      const currentUserData = {
        name: savedUser.fullName || savedUser.name || 'User',
        email: savedUser.email,
        phone: savedUser.phone || '+1 234 567 8900',
        location: savedUser.location || 'New York, USA',
        joinDate: savedUser.joinDate || new Date().toLocaleDateString('en-US', { 
          year: 'numeric', 
          month: 'long', 
          day: 'numeric' 
        }),
      };
      
      localStorage.setItem("currentUser", JSON.stringify(currentUserData));
      localStorage.setItem("user", JSON.stringify({ email }));
      
      // Dispatch custom event to notify other components
      window.dispatchEvent(new CustomEvent('userUpdated', { 
        detail: currentUserData 
      }));
      
      navigate("/");
    } else {
      alert("Invalid email or password. Try again.");
    }
  };

  const handleRegister = (e) => {
    e.preventDefault();

    if (!fullName || !email || !password || !confirmPassword) {
      alert("Please fill in all fields.");
      return;
    }

    if (password !== confirmPassword) {
      alert("Passwords do not match.");
      return;
    }

    if (!agreeToTerms) {
      alert("Please agree to Terms of Service and Privacy Policy.");
      return;
    }

    const userData = {
      fullName,
      email,
      password,
      phone: '+1 234 567 8900',
      location: 'New York, USA',
      joinDate: new Date().toLocaleDateString('en-US', { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
      }),
    };

    localStorage.setItem("userCredentials", JSON.stringify(userData));
    alert("Registration successful! Please log in.");
    setIsLogin(true);
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 relative overflow-hidden">
      {/* Animated Movie Elements Background */}
      <div className="absolute inset-0">
        {/* Floating Movie Reels */}
        <div className="absolute top-10 left-10 w-20 h-20 border-4 border-purple-500/30 rounded-full animate-spin-slow">
          <div className="absolute inset-2 border-4 border-purple-500/50 rounded-full"></div>
          <div className="absolute inset-4 border-2 border-purple-500/70 rounded-full"></div>
          <div className="absolute inset-6 bg-purple-500/20 rounded-full"></div>
        </div>
        
        <div className="absolute top-20 right-20 w-16 h-16 border-4 border-pink-500/30 rounded-full animate-spin-slow-reverse">
          <div className="absolute inset-2 border-4 border-pink-500/50 rounded-full"></div>
          <div className="absolute inset-4 border-2 border-pink-500/70 rounded-full"></div>
          <div className="absolute inset-6 bg-pink-500/20 rounded-full"></div>
        </div>

        <div className="absolute bottom-20 left-20 w-24 h-24 border-4 border-blue-500/30 rounded-full animate-spin-slow">
          <div className="absolute inset-2 border-4 border-blue-500/50 rounded-full"></div>
          <div className="absolute inset-4 border-2 border-blue-500/70 rounded-full"></div>
          <div className="absolute inset-6 bg-blue-500/20 rounded-full"></div>
        </div>

        {/* Floating Film Strips */}
        <div className="absolute top-1/4 left-1/4 w-32 h-2 bg-gradient-to-r from-purple-500/20 to-pink-500/20 animate-float-1 rounded-full"></div>
        <div className="absolute top-1/3 right-1/3 w-40 h-2 bg-gradient-to-r from-pink-500/20 to-blue-500/20 animate-float-2 rounded-full"></div>
        <div className="absolute bottom-1/4 left-1/3 w-36 h-2 bg-gradient-to-r from-blue-500/20 to-purple-500/20 animate-float-3 rounded-full"></div>

        {/* Movie Icons */}
        <div className="absolute top-1/6 right-1/6 text-6xl text-purple-500/20 animate-pulse-slow">🎬</div>
        <div className="absolute top-1/2 left-1/6 text-5xl text-pink-500/20 animate-pulse-slow-delay">🎥</div>
        <div className="absolute bottom-1/6 right-1/4 text-6xl text-blue-500/20 animate-pulse-slow">🎭</div>
        <div className="absolute top-3/4 left-1/5 text-5xl text-purple-500/20 animate-pulse-slow-delay">🎪</div>
        <div className="absolute top-1/5 left-1/2 text-4xl text-pink-500/20 animate-pulse-slow">🎨</div>
        <div className="absolute bottom-1/3 right-1/5 text-5xl text-blue-500/20 animate-pulse-slow">🎯</div>

        {/* Particle Effects */}
        <div className="absolute top-1/4 left-1/3 w-1 h-1 bg-purple-400 rounded-full animate-twinkle-1"></div>
        <div className="absolute top-1/2 right-1/4 w-1 h-1 bg-pink-400 rounded-full animate-twinkle-2"></div>
        <div className="absolute bottom-1/3 left-1/2 w-1 h-1 bg-blue-400 rounded-full animate-twinkle-3"></div>
        <div className="absolute top-3/4 right-1/3 w-1 h-1 bg-purple-400 rounded-full animate-twinkle-4"></div>
        <div className="absolute top-1/6 left-2/3 w-1 h-1 bg-pink-400 rounded-full animate-twinkle-5"></div>
        <div className="absolute bottom-1/6 right-2/3 w-1 h-1 bg-blue-400 rounded-full animate-twinkle-6"></div>

        {/* Gradient Overlays */}
        <div className="absolute top-0 left-0 w-96 h-96 bg-purple-500/10 rounded-full filter blur-3xl animate-pulse-slow"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-pink-500/10 rounded-full filter blur-3xl animate-pulse-slow-delay"></div>
        <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-blue-500/10 rounded-full filter blur-3xl animate-pulse-slow"></div>
      </div>

      <div className="bg-white/10 backdrop-blur-md p-8 rounded-3xl shadow-2xl w-full max-w-md border border-white/20 relative z-10">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg animate-bounce-slow">
            <span className="text-white text-2xl font-bold">🎬</span>
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">
            {isLogin ? "Welcome Back" : "Create Account"}
          </h1>
          <p className="text-gray-300 text-sm">
            {isLogin
              ? "Enter your details to access your account"
              : "Enter your details to create your account"}
          </p>
        </div>

        {isLogin ? (
          <form onSubmit={handleLogin} className="space-y-5">
            {/* Email */}
            <div>
              <input
                type="email"
                placeholder="Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                required
              />
            </div>

            {/* Password */}
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 pr-12 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-white transition-colors"
              >
                {showPassword ? (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                ) : (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                  </svg>
                )}
              </button>
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center text-gray-300 text-sm">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="mr-2 rounded border-gray-600 bg-gray-700 text-purple-600 focus:ring-purple-500"
                />
                Remember me
              </label>
              <a href="#" className="text-purple-400 text-sm hover:text-purple-300 transition-colors">
                Forgot password?
              </a>
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-3 rounded-xl font-semibold hover:from-purple-700 hover:to-pink-700 transition-all transform hover:scale-[1.02] active:scale-[0.98] shadow-lg"
            >
              Sign In
            </button>

            <p className="text-center text-gray-300 text-sm">
              Don't have an account?{" "}
              <button
                type="button"
                onClick={() => setIsLogin(false)}
                className="text-purple-400 hover:text-purple-300 font-medium transition-colors"
              >
                Create Account
              </button>
            </p>
          </form>
        ) : (
          <form onSubmit={handleRegister} className="space-y-4">
            <input
              type="text"
              placeholder="Full Name"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
              required
            />
            <input
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
              required
            />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
              required
            />
            <input
              type="password"
              placeholder="Confirm Password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
              required
            />

            <label className="flex items-start text-gray-300 text-sm">
              <input
                type="checkbox"
                checked={agreeToTerms}
                onChange={(e) => setAgreeToTerms(e.target.checked)}
                className="mr-2 mt-1 rounded border-gray-600 bg-gray-700 text-purple-600 focus:ring-purple-500"
                required
              />
              <span>
                I agree to the <a href="#" className="text-purple-400 hover:text-purple-300 transition-colors">Terms</a> and{" "}
                <a href="#" className="text-purple-400 hover:text-purple-300 transition-colors">Privacy Policy</a>
              </span>
            </label>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-3 rounded-xl font-semibold hover:from-purple-700 hover:to-pink-700 transition-all transform hover:scale-[1.02] active:scale-[0.98] shadow-lg"
            >
              Create Account
            </button>

            <p className="text-center text-gray-300 text-sm">
              Already have an account?{" "}
              <button
                type="button"
                onClick={() => setIsLogin(true)}
                className="text-purple-400 hover:text-purple-300 font-medium transition-colors"
              >
                Sign In
              </button>
            </p>
          </form>
        )}
      </div>

      <style jsx>{`
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        
        @keyframes spin-slow-reverse {
          from { transform: rotate(360deg); }
          to { transform: rotate(0deg); }
        }
        
        @keyframes float-1 {
          0%, 100% { transform: translate(0, 0) rotate(0deg); }
          50% { transform: translate(30px, -20px) rotate(180deg); }
        }
        
        @keyframes float-2 {
          0%, 100% { transform: translate(0, 0) rotate(0deg); }
          50% { transform: translate(-40px, 30px) rotate(180deg); }
        }
        
        @keyframes float-3 {
          0%, 100% { transform: translate(0, 0) rotate(0deg); }
          50% { transform: translate(20px, 40px) rotate(180deg); }
        }
        
        @keyframes pulse-slow {
          0%, 100% { opacity: 0.3; transform: scale(1); }
          50% { opacity: 0.6; transform: scale(1.1); }
        }
        
        @keyframes pulse-slow-delay {
          0%, 100% { opacity: 0.3; transform: scale(1); }
          50% { opacity: 0.6; transform: scale(1.1); }
        }
        
        @keyframes twinkle-1 {
          0%, 100% { opacity: 0; transform: scale(0); }
          50% { opacity: 1; transform: scale(1); }
        }
        
        @keyframes twinkle-2 {
          0%, 100% { opacity: 0; transform: scale(0); }
          50% { opacity: 1; transform: scale(1); }
        }
        
        @keyframes twinkle-3 {
          0%, 100% { opacity: 0; transform: scale(0); }
          50% { opacity: 1; transform: scale(1); }
        }
        
        @keyframes twinkle-4 {
          0%, 100% { opacity: 0; transform: scale(0); }
          50% { opacity: 1; transform: scale(1); }
        }
        
        @keyframes twinkle-5 {
          0%, 100% { opacity: 0; transform: scale(0); }
          50% { opacity: 1; transform: scale(1); }
        }
        
        @keyframes twinkle-6 {
          0%, 100% { opacity: 0; transform: scale(0); }
          50% { opacity: 1; transform: scale(1); }
        }
        
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        
        .animate-spin-slow {
          animation: spin-slow 8s linear infinite;
        }
        
        .animate-spin-slow-reverse {
          animation: spin-slow-reverse 10s linear infinite;
        }
        
        .animate-float-1 {
          animation: float-1 6s ease-in-out infinite;
        }
        
        .animate-float-2 {
          animation: float-2 7s ease-in-out infinite;
        }
        
        .animate-float-3 {
          animation: float-3 8s ease-in-out infinite;
        }
        
        .animate-pulse-slow {
          animation: pulse-slow 4s ease-in-out infinite;
        }
        
        .animate-pulse-slow-delay {
          animation: pulse-slow-delay 4s ease-in-out infinite 2s;
        }
        
        .animate-twinkle-1 {
          animation: twinkle-1 3s ease-in-out infinite;
        }
        
        .animate-twinkle-2 {
          animation: twinkle-2 3s ease-in-out infinite 0.5s;
        }
        
        .animate-twinkle-3 {
          animation: twinkle-3 3s ease-in-out infinite 1s;
        }
        
        .animate-twinkle-4 {
          animation: twinkle-4 3s ease-in-out infinite 1.5s;
        }
        
        .animate-twinkle-5 {
          animation: twinkle-5 3s ease-in-out infinite 2s;
        }
        
        .animate-twinkle-6 {
          animation: twinkle-6 3s ease-in-out infinite 2.5s;
        }
        
        .animate-bounce-slow {
          animation: bounce-slow 2s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default Login;
