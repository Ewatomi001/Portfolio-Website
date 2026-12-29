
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

      <a href="mailto:hello@example.com" className="nav-contact">
        Let's talk <ArrowUpRight size={16} />
      </a>
    </header>
  );
}
