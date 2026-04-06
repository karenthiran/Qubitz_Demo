import { Eye, EyeOff, Loader2, Lock, User } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

// environmental URL for API call
const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

export const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false); // New state for visibility
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await fetch(`${API_BASE_URL}/api/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (data.success) {
        localStorage.setItem("adminToken", data.token);
        localStorage.setItem("userRole", data.user.role);
        navigate("/qubitzadmin");
      } else {
        setError(data.message || "Login failed. Check your credentials.");
      }
    } catch (err) {
      setError("Server error. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className='py-8 min-h-[80vh] flex items-center justify-center px-4'>
      <div className='w-full max-w-sm'>
        <form
          onSubmit={handleLogin}
          className='bg-white/90 backdrop-blur-xl border border-slate-200 p-8 md:p-10 rounded-3xl shadow-2xl space-y-6'
        >
          <div className='text-center space-y-1 mb-4'>
            <h2 className='text-slate-900 text-2xl font-bold'>Welcome!</h2>
            <p className='text-slate-500 text-xs'>
              Please enter your admin credentials
            </p>
          </div>

          {error && (
            <div className='bg-red-50 text-red-600 text-xs p-3 rounded-xl border border-red-100 text-center'>
              {error}
            </div>
          )}

          <div className='space-y-4'>
            {/* Email Input */}
            <div className='group relative'>
              <User className='absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-blue-600 transition-colors' />
              <input
                type='email'
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder='Admin Email'
                className='w-full bg-slate-100 border border-slate-300 rounded-2xl py-4 pl-12 pr-4 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all'
              />
            </div>

            {/* Password Input */}
            <div className='group relative'>
              <Lock className='absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-blue-600 transition-colors' />
              <input
                type={showPassword ? "text" : "password"} // Dynamic type
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder='Password'
                className='w-full bg-slate-100 border border-slate-300 rounded-2xl py-4 pl-12 pr-12 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all'
              />
              {/* Show/Hide Toggle Button */}
              <button
                type='button'
                onClick={() => setShowPassword(!showPassword)}
                className='absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-blue-600 transition-colors focus:outline-none'
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>

          <button
            disabled={loading}
            type='submit'
            className='w-full bg-gradient-to-r from-blue-500 to-indigo-500 py-4 rounded-2xl text-white font-bold shadow-lg hover:shadow-blue-500/30 active:scale-[0.98] transition-all uppercase tracking-wider text-sm flex justify-center items-center'
          >
            {loading ? (
              <Loader2 className='animate-spin' size={20} />
            ) : (
              "Sign In"
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
