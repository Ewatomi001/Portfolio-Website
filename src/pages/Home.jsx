
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <main>
      <section className="hero container">

        <div className="hero-top">
          <span className="eyebrow">
            <span className="status-dot" />
            AVAILABLE FOR SELECT PROJECTS
          </span>
          <span className="hero-location">
            BASED IN NIGERIA · WORKING GLOBALLY
          </span>
        </div>

        <div className="hero-content">
          <p className="intro-label">Hello, I'm Barakat 👋</p>

          <h1>
            I design digital
            <br />
            experiences that
            <br />
            <span>make sense.</span>
          </h1>

          <div className="hero-bottom">
            <p className="hero-description">
              I'm a UI/UX and Product Designer passionate
              about turning complex problems into simple,
              thoughtful and meaningful digital experiences.
              I combine design thinking, creativity and AI
              to build products that work for people.
            </p>

            <div className="hero-actions">
              <a href="#work" className="button button-dark">
                Explore my work <ArrowUpRight size={18} />
              </a>

              <Link to="/about" className="text-link">
                More about me <ArrowUpRight size={17} />
              </Link>
            </div>
          </div>
        </div>

        <div className="hero-footer">
          <span>PRODUCT DESIGN · UI/UX · CREATIVE THINKING</span>
          <a href="#work">
            SCROLL TO EXPLORE <ArrowDown size={15} />
          </a>
        </div>
      </section>

      <section className="selected-work container" id="work">
        <div className="section-heading">
          <div>
            <span className="eyebrow">A LITTLE INTRODUCTION</span>
            <h2>Good design goes<br />beyond the screen.</h2>
          </div>
          <p>
            I enjoy solving real problems, creating
            intuitive experiences and making technology
            feel a little more human.
          </p>
        </div>

        <div className="work-preview">
          <div className="work-card">
            <span>01 / SELECTED PROJECT</span>
            <h3>Settlla</h3>
            <p>
              Making home renting happen seamlessly
              and legitimately.
            </p>
            <span className="work-type">PRODUCT DESIGN</span>
          </div>

          <div className="work-card work-blue">
            <span>02 / SELECTED PROJECT</span>
            <h3>CoolDataPlug</h3>
            <p>
              Building a consistent design language
              for a growing digital product.
            </p>
            <span className="work-type">DESIGN SYSTEM</span>
          </div>
        </div>
      </section>
    </main>
  );
}
