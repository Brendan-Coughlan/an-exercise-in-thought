import { Link } from "react-router-dom";

export default function Login() {
  return (
    <section>
      <h1>Sign in</h1>
      <p>Access your journal from any device.</p>

      <p>
        Don't have an account?{" "}
        <Link to="/register">Create one</Link>
      </p>
    </section>
  );
}