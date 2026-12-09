import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { loginUser } from "../api/auth.api";

function Login() {
    const navigate = useNavigate();

    const [form, setForm] = useState({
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
            const data = await loginUser(form);

            localStorage.setItem("token", data.token);
            localStorage.setItem("user", JSON.stringify(data.user));

            navigate("/dashboard");

        }
        catch (err) {
            setError(
                err.response?.data?.message || "Login Failed"
            );

        }
        finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-container">
            <h1>Welcome Back!</h1>
            <p> Ready for your next workout?</p>
            <form onSubmit={handleSubmit}>
                <input
                    name="email"
                    type="email"
                    placeholder="Enter email"
                    onChange={handleChange}
                    value={form.email}
                    required

                />
                <input
                    name="password"
                    type="password"
                    placeholder="Enter password"
                    onChange={handleChange}
                    value={form.password}
                    required

                />
                {error && <p style={{ color: "red" }}>{error}</p>}
                <button type="submit" disabled={loading}>{loading ? "Logging In..." : " Login"}</button>

            </form>
            <p>Don't have an account?<Link to="/signup" >Sign up</Link></p>
        </div>
    )

}
export default Login;