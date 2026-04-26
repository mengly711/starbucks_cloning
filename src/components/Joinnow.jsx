import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Loader2, Eye, EyeOff } from "lucide-react";

export default function Authform() {
  const navigate = useNavigate();

  const [isLoading, setIsLoading] = useState(false);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [emailFocus, setEmailFocus] = useState(false);
  const [passwordFocus, setPasswordFocus] = useState(false);

  const [showPassword, setShowPassword] = useState(false);

  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    let valid = true;

    setEmailError("");
    setPasswordError("");

    if (!email) {
      setEmailError("Enter an email/username.");
      valid = false;
    }

    if (!password) {
      setPasswordError("Enter a password.");
      valid = false;
    }

    if (!valid) return;

    setIsLoading(true);

    const progressBar = document.getElementById("top-progress");
    progressBar.style.width = "40%";

    setTimeout(() => {
      progressBar.style.width = "100%";
    }, 300);

    setTimeout(() => {
      setIsLoading(false);
      progressBar.style.width = "0%";
      navigate("/");
    }, 1200);
  };

  const emailActive = emailFocus || email;
  const passwordActive = passwordFocus || password;

  return (
    <>
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center px-4">
        {/* Progress Bar */}
        <div
          id="top-progress"
          className="fixed top-0 left-0 h-[3px] bg-[#006241] z-50 transition-all duration-500 w-0"
        />

        <div className="text-center max-w-lg mx-auto py-12 px-4"> 
          <h1 className="text-3xl font-bold text-gray-900 mb-10">
            Create an account
          </h1>
          <h2 className="text-xs font-bold text-[16px] text-uppercase text-gray-400 md-text-center tracking-[2px]">
            STARBUCKS® REWARDS
          </h2>
          <p className="md-text-center text-sm font-extrabold text-gray-900 mt-4 leading-relaxed">
            Join Starbucks Rewards to earn Stars for free food and drinks, any
            way you pay. Get access to mobile ordering, a birthday Reward, and
            more.
          </p>
        </div>

        <div className="bg-white w-full max-w-md rounded-2xl shadow-[0_8px_30px_rgba(0,0,0,0.08)] p-8">
          <h2 className="text-[17px] font-semibold mb-6">
            * indicates required field
          </h2>
          <h1 className="text-lg font-medium">
            Personal Information
          </h1>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Email */}
            <div className="relative mt-2">
              <input
                type="email"
                value={email}
                onFocus={() => setEmailFocus(true)}
                onBlur={() => setEmailFocus(false)}
                onChange={(e) => setEmail(e.target.value)}
                className={`w-full px-4 pt-5 pb-2 border rounded-lg outline-none transition
                ${
                  emailError
                    ? "border-red-500"
                    : "border-gray-300 focus:border-[#006241]"
                }`}
              />

              <label
                className={`absolute left-4 bg-white px-1 transition-all duration-200 pointer-events-none
                ${
                  emailActive
                    ? "-top-2 text-sm text-[#006241]"
                    : "top-3 text-base text-gray-400"
                }`}
              >
                * First name
              </label>

              {emailError && (
                <p className="text-red-500 text-sm mt-1">{emailError}</p>
              )}
            </div>

            {/* Password */}
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onFocus={() => setPasswordFocus(true)}
                onBlur={() => setPasswordFocus(false)}
                onChange={(e) => setPassword(e.target.value)}
                className={`w-full px-4 pr-10 pt-5 pb-2 border rounded-lg outline-none transition
                ${
                  passwordError
                    ? "border-red-500"
                    : "border-gray-300 focus:border-[#006241]"
                }`}
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>

              <label
                className={`absolute left-4 bg-white px-1 transition-all duration-200 pointer-events-none
                ${
                  passwordActive
                    ? "-top-2 text-sm text-[#006241]"
                    : "top-3 text-base text-gray-400"
                }`}
              >
                * Password
              </label>

              {passwordError && (
                <p className="text-red-500 text-sm mt-1">{passwordError}</p>
              )}
            </div>

            {/* 🔥 NEW OPTIONS SECTION */}
            <div className="flex items-center justify-between text-sm">
              {/* Checkbox */}
              <label className="flex items-center gap-2 text-gray-600">
                <input type="checkbox" className="accent-[#006241] w-4 h-4" />
                Keep me signed in
              </label>

              {/* Links */}
              <div className="flex flex-col text-right gap-1">
                <button
                  type="button"
                  className="text-[#006241] hover:underline"
                >
                  Forgot your username?
                </button>
                <button
                  type="button"
                  className="text-[#006241] hover:underline"
                >
                  Forgot your password?
                </button>
              </div>
            </div>

            {/* Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full flex items-center justify-center gap-2 bg-[#006241] text-white py-3 rounded-full font-semibold hover:bg-[#004f34] transition disabled:opacity-60"
            >
              {isLoading ? (
                <>
                  <Loader2 className="animate-spin w-5 h-5" />
                  Signing in...
                </>
              ) : (
                "Sign in"
              )}
            </button>
          </form>
        </div>
      </div>
      {/* ⭐ Rewards Box */}
      <div className="h-40 bg-gray-50 flex flex-col items-center justify-center px-4">
        {/* Title */}
        <h3 className="text-base font-semibold text-gray-900">
          Join Starbucks® Rewards
        </h3>

        {/* Text */}
        <p className="text-xs text-gray-600 mt-2 leading-relaxed">
          As a member, start earning free food and drinks, unlock our best
          offers and celebrate your birthday with a treat from us. Best of all,
          it's free to join.
        </p>

        {/* Button */}
        <button
          type="button"
          className="mt-3 px-4 py-1.5 border border-[#006241] text-[#006241] rounded-full text-sm font-semibold hover:bg-[#006241] hover:text-white transition"
        >
          Join now
        </button>
      </div>
    </>
  );
}
