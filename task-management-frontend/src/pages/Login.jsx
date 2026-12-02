
import { useState } from "react";

import {
    Link,
    useLocation,
    useNavigate,
} from "react-router-dom";

import {
    Eye,
    EyeOff,
    CheckSquare,
    Lock,
    Mail,
} from "lucide-react";

import { useAuth } from "../context/AuthContext";

const Login = () => {

    const navigate = useNavigate();
    const location = useLocation();

    const { login } = useAuth();

    const [formData, setFormData] = useState({
        email: "",
        password: "",
    });

    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const successMessage = location.state?.message;

    const sessionExpired =
        new URLSearchParams(location.search).get("session") === "expired";

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        setError("");
        setLoading(true);

        try {
            await login(formData);

            navigate("/dashboard", { replace: true });

        } catch (err) {

            if (err.response?.status === 401) {
                setError("Invalid email or password.");
            } else {
                setError(
                    err.response?.data?.message ||
                    "Unable to sign in right now. Please check that the backend is running and try again."
                );
            }

        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-slate-950 flex items-center justify-center px-4 py-10">

            <div className="w-full max-w-md">

                <div className="text-center mb-8">

                    <div className="inline-flex items-center justify-center bg-blue-600 p-3 rounded-2xl mb-4">
                        <CheckSquare
                            size={30}
                            className="text-white"
                        />
                    </div>

                    <h1 className="text-3xl font-bold text-white">
                        TaskFlow
                    </h1>

                    <p className="text-slate-400 mt-2">
                        Manage your tasks. Stay productive.
                    </p>

                </div>

                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 shadow-xl">

                    <h2 className="text-2xl font-semibold text-white">
                        Welcome Back!
                    </h2>

                    <p className="text-slate-400 text-sm mt-2 mb-7">
                        Sign in to continue to your account.
                    </p>

                    {sessionExpired && (
                        <div className="bg-yellow-500/10 border border-yellow-500/30 text-yellow-400 p-3 rounded-lg text-sm mb-5">
                            Your session has expired. Please log in again.
                        </div>
                    )}

                    {successMessage && (
                        <div className="bg-green-500/10 border border-green-500/30 text-green-400 p-3 rounded-lg text-sm mb-5">
                            {successMessage}
                        </div>
                    )}

                    {error && (
                        <div className="bg-red-500/10 border border-red-500/30 text-red-400 p-3 rounded-lg text-sm mb-5">
                            {error}
                        </div>
                    )}

                    <form
                        onSubmit={handleSubmit}
                        className="space-y-5"
                    >

                        <div>

                            <label className="block text-sm text-slate-300 mb-2">
                                Email Address
                            </label>

                            <div className="relative">

                                <Mail
                                    className="absolute left-3 top-3 text-slate-500"
                                    size={19}
                                />

                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder="Enter your email"
                                    autoComplete="email"
                                    required
                                    className="w-full bg-slate-800 border border-slate-700 rounded-lg py-3 pl-11 pr-4 text-white outline-none focus:border-blue-500"
                                />

                            </div>

                        </div>

                        <div>

                            <label className="block text-sm text-slate-300 mb-2">
                                Password
                            </label>

                            <div className="relative">

                                <Lock
                                    className="absolute left-3 top-3 text-slate-500"
                                    size={19}
                                />

                                <input
                                    type={showPassword ? "text" : "password"}
                                    name="password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    placeholder="Enter your password"
                                    autoComplete="current-password"
                                    required
                                    className="w-full bg-slate-800 border border-slate-700 rounded-lg py-3 pl-11 pr-12 text-white outline-none focus:border-blue-500"
                                />

                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-3 top-3 text-slate-400"
                                >
                                    {showPassword
                                        ? <EyeOff size={19} />
                                        : <Eye size={19} />
                                    }
                                </button>

                            </div>

                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white font-semibold py-3 rounded-lg transition"
                        >
                            {loading ? "Signing in..." : "Sign In"}
                        </button>

                    </form>

                    <p className="text-center text-slate-400 text-sm mt-7">
                        Don't have an account?{" "}

                        <Link
                            to="/register"
                            className="text-blue-400 hover:text-blue-300 font-semibold"
                        >
                            Create Account
                        </Link>
                    </p>

                </div>

                <p className="text-center text-slate-600 text-xs mt-6">
                    © 2026 TaskFlow. All rights reserved.
                </p>

            </div>

        </div>
    );
};

export default Login;
