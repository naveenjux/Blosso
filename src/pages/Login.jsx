import { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogin = () => {
    login(email);
    navigate("/checkout");
  };

  return (
    <main className="max-w-[720px] mx-auto px-6 py-16">
      <div className="p-6 bg-white dark:bg-[#2d2a1b] rounded-2xl border border-[#e7e3cf] dark:border-[#3d3a2a] shadow-sm">
        <h1 className="text-2xl font-extrabold mb-4">Sign in to your account</h1>

        <p className="text-sm text-[#9a8d4c] mb-6">Enter your email to continue to checkout.</p>

        <div className="space-y-4">
          <label className="block text-sm font-medium">Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full px-4 py-3 rounded-xl border border-[#e7e3cf] bg-transparent"
          />

          <button
            onClick={handleLogin}
            className="w-full bg-primary text-background-dark py-3 rounded-xl font-black text-lg shadow-lg hover:brightness-105 transition-all"
          >
            Continue
          </button>

          <p className="text-xs text-[#9a8d4c] text-center">You will be sent a magic link (test mode) to sign in.</p>
        </div>
      </div>
    </main>
  );
}