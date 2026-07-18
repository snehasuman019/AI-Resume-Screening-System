import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Eye, EyeOff, ShieldCheck } from "lucide-react";

import api from "../Services/api";
import { useAuth } from "../context/AuthContext";

export default function Login() {

    const navigate = useNavigate();
    const { login } = useAuth();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const [showPassword, setShowPassword] = useState(false);

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleSubmit = async (e) => {

        e.preventDefault();

        setLoading(true);
        setError("");

        try {

            const formData = new URLSearchParams();

            formData.append("username", email);
            formData.append("password", password);

            const response = await api.post(
                "/auth/login",
                formData,
                {
                    headers: {
                        "Content-Type":
                            "application/x-www-form-urlencoded",
                    },
                }
            );

            await login(response.data.access_token);

            navigate("/", { replace: true });

        } catch (err) {

            setError(
                err.response?.data?.detail ||
                "Invalid email or password."
            );

        } finally {

            setLoading(false);

        }

    };

    return (

        <div className="min-h-screen flex items-center justify-center px-4 py-12 bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-950">

            <div className="w-full max-w-md rounded-3xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 shadow-2xl p-10">

                <div className="flex justify-center mb-5">

                    <ShieldCheck
                        size={55}
                        className="text-blue-600"
                    />

                </div>

                <h1 className="text-4xl font-extrabold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent text-center mb-2">

                    ScreenAI

                </h1>

                <p className="text-gray-600 dark:text-gray-300 text-center mb-8">

                    Recruiter Login

                </p>

                {error && (

                    <div className="mb-5 rounded-xl border border-red-300 bg-red-100 text-red-700 p-3 text-sm">

                        ⚠ {error}

                    </div>

                )}

                <form
                    onSubmit={handleSubmit}
                    className="space-y-5"
                >

                    <div>

                        <label className="block mb-2 text-sm font-semibold text-gray-700 dark:text-gray-300">

                            Email

                        </label>

                        <input
                            type="email"
                            placeholder="example@gmail.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full rounded-xl border border-gray-300 bg-white text-gray-900 placeholder-gray-400 dark:bg-gray-800 dark:text-white dark:placeholder-gray-500 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            required
                        />

                    </div>

                    <div>

                        <label className="block mb-2 text-sm font-semibold text-gray-700 dark:text-gray-300">

                            Password

                        </label>

                        <div className="relative">

                            <input
                                type={
                                    showPassword
                                        ? "text"
                                        : "password"
                                }
                                placeholder="••••••••"
                                value={password}
                                onChange={(e) =>
                                    setPassword(
                                        e.target.value
                                    )
                                }
                                className="w-full rounded-xl border border-gray-300 bg-white text-gray-900 placeholder-gray-400 dark:bg-gray-800 dark:text-white dark:placeholder-gray-500 px-4 py-3 pr-12 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                required
                            />

                            <button
                                type="button"
                                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-blue-600"
                                onClick={() =>
                                    setShowPassword(
                                        !showPassword
                                    )
                                }
                            >

                                {showPassword ? (

                                    <EyeOff size={20} />

                                ) : (

                                    <Eye size={20} />

                                )}

                            </button>

                        </div>

                    </div>

                    <div className="flex items-center justify-between text-sm">

                        <label className="flex items-center gap-2 text-gray-600 dark:text-gray-300">

                            <input
                                type="checkbox"
                                className="rounded"
                            />

                            Remember Me

                        </label>

                        <button
                            type="button"
                            className="text-blue-600 hover:underline"
                        >

                            Forgot Password?

                        </button>

                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 py-3 font-semibold text-white shadow-lg hover:shadow-xl hover:scale-[1.02] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                    >

                        {loading ? "Signing In..." : "Login"}

                    </button>

                </form>

            </div>

        </div>

    );

}