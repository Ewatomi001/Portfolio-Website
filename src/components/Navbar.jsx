
import { Link, NavLink } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

export default function Navbar() {
  return (
    <header className="navbar">
      <Link to="/" className="logo">
        Ewa<span>Techie.</span>
      </Link>

      <nav>
        <NavLink to="/">Home</NavLink>
        <NavLink to="/about">About</NavLink>
        <NavLink to="/journal">Journal</NavLink>
        <a href="/#work">Work</a>
      </nav>

    <a
          href="https://mail.google.com/mail/?view=cm&fs=1&to=ewatechie001@gmail.com&su=Let's%20Work%20Together&body=Hello%20Barakat,%0D%0A%0D%0AI%20came%20across%20your%20portfolio%20and%20would%20love%20to%20discuss%20a%20potential%20project%20with%20you."
          target="_blank"
          rel="noopener noreferrer"
          className="button button-dark"
        >
        Let's talk <ArrowUpRight size={16} />
      </a>
    </header>
  );
}
