import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { registerUser } from "../api/auth.api";

function Signup() {
    const navigate = useNavigate();

    const [form, setForm] = useState({
        name: "",
        username: "",
        email: "",
        password: ""
    });
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };
    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        try {
            const data = await registerUser(form);
            localStorage.setItem("token", data.token);
            localStorage.setItem("user", JSON.stringify(data.user));
            navigate("/dashboard");

        }
        catch (err) {
            console.error("frontend error:", err);
            setError(err.response?.data?.message || "Registeration failed");

        }
        finally {
            setLoading(false);
        }
    };
    return (
        <div className="auth-container">
            <h1>JOIN SOCIAL FITNESS</h1>
            <p>Workout Together. Stay Motivated</p>
            <form onSubmit={handleSubmit}>
                <input
                    name="name"
                    placeholder="Full name"
                    value={form.name}
                    onChange={handleChange}
                    required
                />
                <input
                    name="username"
                    placeholder="Username"
                    value={form.username}
                    onChange={handleChange}
                    required
                />
                <input
                    name="email"
                    placeholder="Email"
                    value={form.email}
                    onChange={handleChange}
                    required
                />
                <input
                    name="password"
                    placeholder="Password(minimum 8 characters"
                    value={form.password}
                    onChange={handleChange}
                    minLength={8}
                    required
                />
                {error && <p style={{ color: "red" }}>{error}</p>}
                <button type="submit" disabled={loading}>{loading ? "creating account..." : " Sign Up"}</button>
            </form>

            <p>Already have an account?<Link to="/login" >Login</Link></p>
        </div>
    );

}
export default Signup;