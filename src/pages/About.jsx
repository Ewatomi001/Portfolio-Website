import { ArrowUpRight } from "lucide-react";

export default function About() {
  return (
    <main className="about-page container">
      <section className="about-hero">
        <div className="about-hero-top">
          <span className="eyebrow">A LITTLE ABOUT ME</span>
          <span className="about-location">
            BASED IN NIGERIA · WORKING GLOBALLY
          </span>
        </div>

        <h1>
          Designer by passion.
          <br />
          <span>Problem solver by nature.</span>
        </h1>

        <p className="about-lead">
          I'm Barakat Opeyemi Abdulhakeem, a UI/UX and Product Designer who
          enjoys making digital experiences simpler, clearer and more
          meaningful.
        </p>
      </section>

      <section className="about-story">
        <div className="about-image">
          <div
            className="about-image-art"
            role="img"
            aria-label="A warm abstract portrait illustration"
          >
            <span className="about-image-monogram">
              B<span>.</span>
            </span>
            <span className="about-image-caption">
              DESIGNING WITH PEOPLE IN MIND
            </span>
          </div>
        </div>

        <div className="about-copy">
          <span className="eyebrow">MY STORY</span>

          <h2>Curiosity led me here.</h2>

          <p>
            My journey into technology started long before I knew what UI/UX
            design was. Growing up, I was fascinated by computers. From playing
            games to exploring typing applications, I was always curious about
            what I could do with a computer.
          </p>

          <p>
            That curiosity led me to study Computer Science at Bayero
            University, Kano. Although I initially explored the technical side
            of technology, I eventually discovered that my interests leaned more
            towards understanding people, solving problems and creating digital
            experiences.
          </p>

          <p>
            I found UI/UX design, and things started making sense. Since 2022,
            I've been building my experience in product design, working on
            digital products, collaborating with developers and helping teams
            turn ideas into usable solutions.
          </p>

          <p>
            Today, I combine thoughtful design, creativity and AI tools without
            losing the human touch in my work.
          </p>
        </div>
      </section>

      <section className="approach-section">
        <span className="eyebrow">WHAT GUIDES MY WORK</span>
        <h2>Good work starts with care.</h2>

        <div className="approach-grid">
          <article>
            <span>01</span>
            <h3>People first</h3>
            <p>
              I believe good products start with understanding the people using
              them.
            </p>
          </article>

          <article>
            <span>02</span>
            <h3>Simplicity matters</h3>
            <p>
              I enjoy breaking down complex ideas into clear and intuitive
              experiences.
            </p>
          </article>

          <article>
            <span>03</span>
            <h3>Always intentional</h3>
            <p>
              Every design decision should have a purpose and contribute to the
              experience.
            </p>
          </article>
        </div>
      </section>

      <section className="experience-section">
        <span className="eyebrow">MY BACKGROUND</span>
        <h2>Where I've been.</h2>

        <div className="experience-item">
          <div>
            <h3>Lead UI/UX Designer</h3>
            <p>IHIFIX</p>
          </div>
          <span>2025</span>
        </div>

        <div className="experience-item">
          <div>
            <h3>Junior UI/UX Designer</h3>
            <p>IHIFIX</p>
          </div>
          <span>2025</span>
        </div>

        <div className="experience-item">
          <div>
            <h3>B.Sc. Computer Science</h3>
            <p>Bayero University, Kano</p>
          </div>
          <span>Education</span>
        </div>
      </section>

      <section className="about-cta">
        <span className="eyebrow">HAVE SOMETHING IN MIND?</span>
        <h2>Let's make something meaningful.</h2>
        <a
          href="https://mail.google.com/mail/?view=cm&fs=1&to=ewatechie001@gmail.com&su=Let's%20Work%20Together&body=Hello%20Barakat,%0D%0A%0D%0AI%20came%20across%20your%20portfolio%20and%20would%20love%20to%20discuss%20a%20potential%20project%20with%20you."
          target="_blank"
          rel="noopener noreferrer"
          className="button button-dark"
        >
          Get in touch <ArrowUpRight size={18} />
        </a>
      </section>
    </main>
  );
}
