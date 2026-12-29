
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export const LoginPage = () => {
    const navigate = useNavigate();

    const [usernameInput, setUsernameInput] = useState("");
    const [passwordInput, setPasswordInput] = useState("");

    const handleLogin = async () => {
        try {
            const response = await fetch("http://localhost:5002/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                credentials: "include",
                body: JSON.stringify({
                    username: usernameInput,
                    password: passwordInput
                })
            });

            const data = await response.json();

            if (response.ok) {
                setUsernameInput("");
                setPasswordInput("");
                navigate("/admin");
            } else {
                alert(data.message);
            }

        } catch (error) {
            console.error("Login error:", error);
            alert("Unable to connect to the server");
        }
    };

    return (
        <div className="flex min-h-screen items-center justify-center bg-[#fffdf8] px-4">

            <div className="w-full max-w-md rounded-2xl border border-[#073f7015] bg-[#f8f6ef] px-8 py-5 shadow-[0_8px_30px_rgba(7,63,112,0.08)]">

                {/* Logo */}
                <div className="mb-3 flex justify-center">
                    <img
    src="https://i.postimg.cc/Kj3zVJ4Y/Salt-logo1.png"
    alt="SALT"
    className="h-40 w-auto object-contain"
/>
                </div>

                {/* Heading */}
                <div className="mb-5 text-center">
                    <h1 className="text-2xl font-semibold tracking-wide text-[#073f70]">
                        Admin Access
                    </h1>

                    <p className="mt-1 text-sm text-[#073f7080]">
                        Sign in to manage your restaurant
                    </p>
                </div>

                {/* Username */}
                <div className="mb-4">
                    <label className="mb-2 block text-sm font-medium text-[#073f70]">
                        Username
                    </label>

                    <input
                        type="text"
                        placeholder="Enter your username"
                        value={usernameInput}
                        onChange={(e) => setUsernameInput(e.target.value)}
                        className="w-full rounded-lg border border-[#073f7025] bg-[#fffdf8] px-4 py-2.5 text-sm text-[#073f70] outline-none transition placeholder:text-[#073f7060] focus:border-[#073f70] focus:ring-2 focus:ring-[#073f7015]"
                    />
                </div>

                {/* Password */}
                <div className="mb-5">
                    <label className="mb-2 block text-sm font-medium text-[#073f70]">
                        Password
                    </label>

                    <input
                        type="password"
                        placeholder="Enter your password"
                        value={passwordInput}
                        onChange={(e) => setPasswordInput(e.target.value)}
                        onKeyDown={(e) => {
                            if (e.key === "Enter") handleLogin();
                        }}
                        className="w-full rounded-lg border border-[#073f7025] bg-[#fffdf8] px-4 py-2.5 text-sm text-[#073f70] outline-none transition placeholder:text-[#073f7060] focus:border-[#073f70] focus:ring-2 focus:ring-[#073f7015]"
                    />
                </div>

                {/* Login Button */}
                <button
                    onClick={handleLogin}
                    className="w-full rounded-lg bg-[#073f70] px-4 py-2.5 text-sm font-medium text-white transition duration-200 hover:bg-[#052f54] active:scale-[0.99]"
                >
                    Login
                </button>

                {/* Footer */}
                <p className="mt-4 text-center text-xs text-[#073f7070]">
                    SALT Restaurant Management System
                </p>

            </div>
        </div>
    );
};
