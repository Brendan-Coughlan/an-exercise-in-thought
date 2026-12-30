import { Link } from "react-router-dom";

export default function Register() {
  return (
    <section>
      <h1>Create an Account</h1>
      <p>Keep a lasting record of your thoughts.</p>

      <p>
        Already have an account?{" "}
        <Link to="/login">Sign in</Link>
      </p>
    </section>
  );
}