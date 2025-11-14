import React, { useState } from "react";
import { login } from "../client/sdk.gen";

interface LoginProps {
  onLogin?: (username: string, password: string) => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!username || !password) {
      setError("Please enter both username and password.");
      return;
    }
    setError("");
    try {
      const res = await login({
        body: { username, password }
      });
      const jwt = res.data;
      if (jwt) {
        sessionStorage.setItem("jwt", jwt);
        if (onLogin) {
          onLogin(username, password);
        }
      } else {
        setError("Login failed: No token returned.");
      }
    } catch {
      setError("Login failed: Invalid credentials or server error.");
    }
  };

  return (
    <div className="max-w-md mx-auto mt-8 p-8 border border-gray-200 rounded-lg shadow bg-white">
      <img src="/bloom_logo.png" alt="Logo" className="mx-auto mb-4 h-12" />
      <h2 className="text-2xl font-bold mb-6 text-center text-uppercase">Login</h2>
      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <label htmlFor="username" className="block font-semibold text-gray-700 mb-1">
            Username
          </label>
          <input
            id="username"
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            autoComplete="username"
          />
        </div>
        <div className="mb-4">
          <label htmlFor="password" className="block font-semibold text-gray-700 mb-1">
            Password
          </label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            autoComplete="current-password"
          />
        </div>
        {error && <div className="text-red-500 mb-4 text-sm">{error}</div>}
        <button type="submit" className="w-full mt-2 py-2 bg-blue-600 text-white font-semibold rounded hover:bg-blue-700 transition">
          Login
        </button>
      </form>
    </div>
  );
};

export default Login;
