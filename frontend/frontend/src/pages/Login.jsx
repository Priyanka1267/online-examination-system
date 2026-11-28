import { useState } from "react";
import {
  ShieldCheck,
  User,
  Lock,
  GraduationCap,
} from "lucide-react";
import "./Login.css";

function Login() {
  const [role, setRole] = useState("student");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  
const handleLogin = async (e) => {
  e.preventDefault();
  setLoading(true);

  try {
    const response = await fetch(
      "http://localhost:8080/api/auth/login",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: email,
          password: password,
        }),
      }
    );

    const result = await response.text();

    if (!response.ok) {
      alert(result || "Invalid email or password");
      setLoading(false);
      return;
    }

    localStorage.setItem("role", role);
    localStorage.setItem(
      "user",
      JSON.stringify({
        name: email.split("@")[0],
        email: email,
      })
    );

    if (role === "student") {
      window.location.href = "/dashboard";
    } else {
      window.location.href = "/admin";
    }

  } catch (error) {
    alert("Unable to connect to Auth Service");
    setLoading(false);
  }
};


  return (
    <div className="login-page">

      <div className="login-card">

        {/* Header */}
        <div className="login-header">

          <div className="logo">
            <ShieldCheck size={32} />
          </div>

          <h1>ExamEngine</h1>

          <p>
            Distributed Online Examination
            <br />
            & Automated Evaluation
          </p>

        </div>

        {/* Role Selection */}
        <div className="role-selection">

          <button
            type="button"
            className={
              role === "student"
                ? "role active"
                : "role"
            }
            onClick={() => setRole("student")}
          >
            <GraduationCap size={20} />
            Student
          </button>

          <button
            type="button"
            className={
              role === "admin"
                ? "role active"
                : "role"
            }
            onClick={() => setRole("admin")}
          >
            <ShieldCheck size={20} />
            Admin
          </button>

        </div>

        {/* Login Form */}
        <form onSubmit={handleLogin}>

          {/* Email */}
          <div className="input-group">

            <label>Email</label>

            <div className="input-wrapper">

              <User size={18} />

              <input
                name="email"
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) =>
                  setEmail(e.target.value)
                }
                required
              />

            </div>

          </div>

          {/* Password */}
          <div className="input-group">

            <label>Password</label>

            <div className="input-wrapper">

              <Lock size={18} />

              <input
                name="password"
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) =>
                  setPassword(e.target.value)
                }
                required
              />

            </div>

          </div>

          {/* Login Button */}
          <button
            className="login-button"
            type="submit"
            disabled={loading}
          >
            {loading
              ? "Signing in..."
              : "Sign In"}
          </button>

        </form>

        {/* Security Information */}
        <div className="security-info">

          <ShieldCheck size={16} />

          Secure role-based authentication

        </div>

      </div>

    </div>
  );
}

export default Login;