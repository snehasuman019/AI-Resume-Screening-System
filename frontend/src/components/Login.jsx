import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Eye, EyeOff, ShieldCheck, UserPlus, LogIn } from "lucide-react";

import api from "../Services/api";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";

export default function Login() {
    const navigate = useNavigate();
    const { login } = useAuth();
    const { addToast } = useToast();

    const [isRegister, setIsRegister] = useState(false);
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError("");

        const cleanEmail = email.trim();
        const cleanPassword = password.trim();

        try {
            if (isRegister) {
                // Register flow
                if (!name.trim()) {
                    setError("Please enter your full name.");
                    setLoading(false);
                    return;
                }

                await api.post("/auth/register", {
                    name: name.trim(),
                    email: cleanEmail,
                    password: cleanPassword,
                });

                addToast("Account created successfully! Signing in...", "success");

                // Auto login after register
                const formData = new URLSearchParams();
                formData.append("username", cleanEmail);
                formData.append("password", cleanPassword);

                const response = await api.post("/auth/login", formData, {
                    headers: {
                        "Content-Type": "application/x-www-form-urlencoded",
                    },
                });

                await login(response.data.access_token);
                navigate("/", { replace: true });
            } else {
                // Login flow
                const formData = new URLSearchParams();
                formData.append("username", cleanEmail);
                formData.append("password", cleanPassword);

                const response = await api.post("/auth/login", formData, {
                    headers: {
                        "Content-Type": "application/x-www-form-urlencoded",
                    },
                });

                await login(response.data.access_token);
                navigate("/", { replace: true });
            }
        } catch (err) {
            console.error("Auth error:", err);
            if (!err.response) {
                setError("Network error: Unable to connect to the backend server at http://127.0.0.1:8000. Please ensure the backend is running.");
            } else {
                setError(
                    err.response?.data?.detail ||
                    (isRegister ? "Registration failed. Please check details and try again." : "Invalid email or password.")
                );
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center px-4 py-12 bg-gradient-to-br from-slate-900 via-blue-950 to-indigo-950">
            <div className="w-full max-w-md rounded-3xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 shadow-2xl p-8 md:p-10 transition-all">
                <div className="flex justify-center mb-4">
                    <ShieldCheck size={52} className="text-blue-600 dark:text-blue-400" />
                </div>

                <h1 className="text-4xl font-extrabold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent text-center mb-1">
                    ScreenAI
                </h1>

                <p className="text-gray-600 dark:text-gray-400 text-center text-sm mb-6">
                    AI Resume Screening System
                </p>

                {/* Mode Selector Tabs */}
                <div className="flex bg-gray-100 dark:bg-gray-800 p-1 rounded-xl mb-6">
                    <button
                        type="button"
                        onClick={() => {
                            setIsRegister(false);
                            setError("");
                        }}
                        className={`flex-1 flex items-center justify-center gap-2 py-2 text-xs font-bold rounded-lg transition-all ${
                            !isRegister
                                ? "bg-white dark:bg-gray-900 text-blue-600 dark:text-blue-400 shadow-sm"
                                : "text-gray-500 hover:text-gray-800 dark:hover:text-gray-300"
                        }`}
                    >
                        <LogIn size={15} />
                        Sign In
                    </button>
                    <button
                        type="button"
                        onClick={() => {
                            setIsRegister(true);
                            setError("");
                        }}
                        className={`flex-1 flex items-center justify-center gap-2 py-2 text-xs font-bold rounded-lg transition-all ${
                            isRegister
                                ? "bg-white dark:bg-gray-900 text-blue-600 dark:text-blue-400 shadow-sm"
                                : "text-gray-500 hover:text-gray-800 dark:hover:text-gray-300"
                        }`}
                    >
                        <UserPlus size={15} />
                        Create Account
                    </button>
                </div>

                {error && (
                    <div className="mb-5 rounded-xl border border-red-300 bg-red-50 dark:bg-red-950/40 text-red-600 dark:text-red-300 p-3 text-xs font-medium leading-relaxed">
                        ⚠️ {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                    {isRegister && (
                        <div>
                            <label className="block mb-1.5 text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider">
                                Full Name
                            </label>
                            <input
                                type="text"
                                placeholder="e.g. Sneha Suman"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className="w-full rounded-xl border border-gray-300 dark:border-gray-700 bg-white text-gray-900 placeholder-gray-400 dark:bg-gray-800 dark:text-white px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-500"
                                required={isRegister}
                            />
                        </div>
                    )}

                    <div>
                        <label className="block mb-1.5 text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider">
                            Email Address
                        </label>
                        <input
                            type="email"
                            placeholder="recruiter@example.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full rounded-xl border border-gray-300 dark:border-gray-700 bg-white text-gray-900 placeholder-gray-400 dark:bg-gray-800 dark:text-white px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-500"
                            required
                        />
                    </div>

                    <div>
                        <label className="block mb-1.5 text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider">
                            Password
                        </label>
                        <div className="relative">
                            <input
                                type={showPassword ? "text" : "password"}
                                placeholder="••••••••"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full rounded-xl border border-gray-300 dark:border-gray-700 bg-white text-gray-900 placeholder-gray-400 dark:bg-gray-800 dark:text-white px-4 py-2.5 pr-10 text-sm outline-none focus:ring-2 focus:ring-blue-500"
                                required
                            />
                            <button
                                type="button"
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-blue-500"
                                onClick={() => setShowPassword(!showPassword)}
                            >
                                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                            </button>
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full mt-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 py-3 text-sm font-semibold text-white shadow-md hover:shadow-lg hover:scale-[1.01] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {loading
                            ? (isRegister ? "Creating Account..." : "Signing In...")
                            : (isRegister ? "Register Recruiter Account" : "Sign In to Dashboard")}
                    </button>
                </form>

                {/* Information hint box */}
                <div className="mt-6 p-3.5 rounded-xl border border-blue-100 dark:border-blue-900/30 bg-blue-50/50 dark:bg-blue-950/20 text-xs text-blue-800 dark:text-blue-300">
                    <p className="font-semibold text-center">
                        Welcome to ScreenAI! Sign in with your recruiter account or click <span className="font-bold text-blue-600 dark:text-blue-400">"Create Account"</span> above to register a new profile.
                    </p>
                </div>
            </div>
        </div>
    );
}