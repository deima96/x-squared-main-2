import React from "react";
import { motion } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1];

const Team = () => {
  const teamMembers = [
    {
      name: "J. Naveen Reddy",
      position: "Founder and Strategic Investments",
      image: "/assets/team/naveen-reddy.webp",
      description:
        "Drawing from his farming roots, Naveen has built a profound understanding of land value and potential. His foresight in acquisitions ensures XSquared consistently identifies and secures high-growth opportunities.",
    },
    {
      name: "Chand Arora",
      position: "Founding Partner",
      image: "/assets/team/chand-arora.webp",
      description:
        "With a background in economics and finance, Chand drives investment strategy, capital structuring, and risk-managed growth. His data-driven approach forms the financial backbone of XSquared's portfolio.",
    },
    {
      name: "Sanket Shah",
      position: "Head of Design and Strategy",
      image: "/assets/team/sanket-shah.webp",
      description:
        "Sanket translates consumer psychology and lifestyle trends into purposeful designs. His strategic lens ensures every project aligns with evolving market needs and long-term relevance.",
    },
    // {
    //   name: "Varun Mukherjee",
    //   position: "Founder's Office",
    //   image: "/assets/team/varun-mukherjee.webp",
    //   description: "Blending engineering and marketing expertise, Varun bridges strategy and execution at XSquared. As part of the Founder's Office, he drives key initiatives and communication that strengthens processes, and ensures cross-functional alignment. His focus on clarity, problem-solving, and data-driven decisions supports leadership in delivering consistent growth and market impact."
    // }
  ];

  return (
    <div className="team-page">
      {/* Hero Section */}
      <section className="team-hero">
        <div className="team-container">
          <motion.div
            className="team-hero-content"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: EASE }}
          >
            <h1 className="team-title">Our Team</h1>
            <p className="team-intro">
              XSquared's strength lies in the people who lead with vision and
              execute with precision. Each member of our leadership team brings
              deep expertise and a shared commitment to redefining real estate
              in India.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Team Members */}
      <section className="team-section">
        <div className="team-container">
          {teamMembers.map((member, index) => (
            <article
              key={member.name}
              className={`member-row${index % 2 === 1 ? " reverse" : ""}`}
            >
              <motion.figure
                className="member-portrait"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 1, ease: EASE }}
              >
                <div className="portrait-frame">
                  <motion.img
                    src={member.image}
                    alt={`${member.name}, ${member.position}`}
                    loading={index === 0 ? "eager" : "lazy"}
                    initial={{ scale: 1.12 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true, margin: "-80px" }}
                    transition={{ duration: 1.6, ease: EASE }}
                  />
                </div>
              </motion.figure>

              <motion.div
                className="member-content"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 1, delay: 0.2, ease: EASE }}
              >
                <span className="member-index">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="member-position">{member.position}</span>
                <h3 className="member-name">{member.name}</h3>
                <p className="member-description">{member.description}</p>
              </motion.div>
            </article>
          ))}
        </div>
      </section>

      {/* Vision Statement */}
      <section className="team-vision">
        <div className="team-container">
          <motion.div
            className="vision-content"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: EASE }}
          >
            <div className="vision-header">
              <span className="vision-line"></span>
              <h2 className="vision-title">Leadership Philosophy</h2>
              <span className="vision-line"></span>
            </div>
            <span className="vision-mark" aria-hidden="true">
              &ldquo;
            </span>
            <p className="vision-text">
              We believe good leadership is knowing what to pursue, what to
              question, and what to do differently.
            </p>
            <p className="vision-text">
              At XSQUARED, we don’t begin with convention. We begin with
              possibility. We challenge familiar models, bring together diverse
              perspectives, and make decisions with a long-term view.
            </p>
            <p className="vision-text">
              Because leadership, to us, is not about following where the market
              is going. It is about having a point of view on where it should
              go.
            </p>
          </motion.div>
        </div>
      </section>

      <style jsx>{`
        @font-face {
          font-family: "IvarDisplay-Regular";
          src: url("/fonts/IvarDisplay-Regular (1) 1.otf") format("opentype");
          font-display: swap;
        }

        @font-face {
          font-family: "IvarDisplay-Italic";
          src: url("/fonts/IvarDisplay-Italic.otf") format("opentype");
          font-style: italic;
          font-display: swap;
        }

        .team-page {
          --serif: "IvarDisplay-Regular", Georgia, "Times New Roman", serif;
          --serif-italic:
            "IvarDisplay-Italic", Georgia, "Times New Roman", serif;
          --sans: "MontserratRegular", "Montserrat", Arial, sans-serif;
          --sans-strong: "MontserratSemiBold", "Montserrat", Arial, sans-serif;
          background: #fffff3;
          min-height: 100vh;
          padding-top: 80px;
          color: #4e2520;
          overflow-x: hidden;
        }

        .team-container {
          max-width: 1240px;
          margin: 0 auto;
          padding: 0 2rem;
        }

        .member-position {
          display: inline-block;
          font-family: var(--sans-strong);
          font-size: 0.78rem;
          letter-spacing: 0.28em;
          text-transform: uppercase;
          color: #f3793c;
        }

        /* Hero Section */
        .team-hero {
          padding: 7rem 0 5rem;
          text-align: center;
        }

        .team-title {
          font-family:
            "GystVariableLightItalic", "Times New Roman", Times, serif;
          font-style: italic;
          font-weight: 400;
          font-size: clamp(3.75rem, 8vw, 7.5rem);
          line-height: 1;
          letter-spacing: -0.01em;
          color: #4e2520;
          margin: 0;
        }

        .team-intro {
          font-family: var(--sans);
          font-size: clamp(1.2rem, 1.9vw, 1.55rem);
          line-height: 1.65;
          color: rgba(78, 37, 32, 0.85);
          max-width: 820px;
          margin: 2.5rem auto 0;
        }

        /* Team Members */
        .team-section {
          padding: 2rem 0 8rem;
        }

        .member-row {
          display: grid;
          grid-template-columns: minmax(0, 5fr) minmax(0, 6fr);
          align-items: center;
          gap: clamp(3rem, 7vw, 7rem);
          padding: 3rem 0;
        }

        .member-row + .member-row {
          border-top: 1px solid rgba(78, 37, 32, 0.12);
        }

        .member-row.reverse {
          grid-template-columns: minmax(0, 6fr) minmax(0, 5fr);
        }

        .member-row.reverse .member-portrait {
          order: 2;
        }

        .member-portrait {
          position: relative;
          margin: 0;
          padding: 0 1.25rem 1.25rem 0;
        }

        .member-row.reverse .member-portrait {
          padding: 0 0 1.25rem 1.25rem;
        }

        /* offset hairline frame behind the photo */
        .member-portrait::before {
          content: "";
          position: absolute;
          top: 1.25rem;
          left: 1.25rem;
          right: 0;
          bottom: 0;
          border: 1px solid #f3793c;
          pointer-events: none;
        }

        .member-row.reverse .member-portrait::before {
          left: 0;
          right: 1.25rem;
        }

        .portrait-frame {
          position: relative;
          aspect-ratio: 4 / 5;
          overflow: hidden;
          background: #ede6d6;
        }

        .portrait-frame img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          filter: saturate(0.92);
          transition: filter 0.8s ease;
        }

        .member-row:hover .portrait-frame img {
          filter: saturate(1.05);
        }

        .member-content {
          max-width: 560px;
        }

        .member-index {
          display: block;
          font-family: var(--serif-italic);
          font-style: italic;
          font-size: 1.5rem;
          line-height: 1;
          color: rgba(78, 37, 32, 0.4);
          margin-bottom: 2rem;
        }

        .member-name {
          font-family:
            "GystVariableLightItalic", "Times New Roman", Times, serif;
          font-style: italic;
          font-weight: 400;
          font-size: clamp(2.5rem, 4.2vw, 3.75rem);
          line-height: 1.05;
          letter-spacing: -0.01em;
          color: #4e2520;
          margin: 1rem 0 0 0;
        }

        .member-description {
          font-family: var(--sans);
          font-size: 1.05rem;
          line-height: 1.9;
          color: rgba(78, 37, 32, 0.8);
          margin: 2rem 0 0 0;
        }

        /* Vision Section */
        .team-vision {
          background: #4e2520;
          padding: 8rem 0;
          text-align: center;
        }

        .vision-content {
          max-width: 920px;
          margin: 0 auto;
        }

        .vision-header {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 1.5rem;
        }

        .vision-title {
          font-family: var(--sans-strong);
          font-weight: 600;
          font-size: 0.78rem;
          letter-spacing: 0.28em;
          text-transform: uppercase;
          color: #f3793c;
          margin: 0;
          white-space: nowrap;
        }

        .vision-line {
          width: 64px;
          height: 1px;
          background: rgba(243, 121, 60, 0.6);
        }

        .vision-mark {
          display: block;
          font-family: var(--serif-italic);
          font-style: italic;
          font-size: 7rem;
          line-height: 0.6;
          color: #f3793c;
          margin: 3.5rem 0 1rem;
          height: 3rem;
        }

        .vision-text {
          font-family:
            "GystVariableLightItalic", "Times New Roman", Times, serif;
          font-style: italic;
          font-size: clamp(1.4rem, 2.6vw, 2.1rem);
          line-height: 1.6;
          color: #fffff3;
          margin: 0;
        }

        .vision-text + .vision-text {
          margin-top: 1.5rem;
        }

        /* Responsive Design */
        @media (max-width: 1024px) {
          .member-row {
            gap: 3rem;
            padding: 2.5rem 0;
          }

          .member-description {
            font-size: 1rem;
          }
        }

        @media (max-width: 820px) {
          .team-hero {
            padding: 4.5rem 0 3rem;
          }

          .member-row,
          .member-row.reverse {
            grid-template-columns: 1fr;
            gap: 2.5rem;
            padding: 2.5rem 0;
          }

          .member-row.reverse .member-portrait {
            order: 0;
          }

          .member-portrait,
          .member-row.reverse .member-portrait {
            max-width: 460px;
            width: 100%;
            padding: 0 1rem 1rem 0;
          }

          .member-portrait::before,
          .member-row.reverse .member-portrait::before {
            top: 1rem;
            left: 1rem;
            right: 0;
          }

          .member-index {
            margin-bottom: 1.25rem;
          }

          .member-description {
            margin-top: 1.5rem;
          }

          .team-section {
            padding: 1rem 0 5rem;
          }

          .team-vision {
            padding: 5.5rem 0;
          }
        }

        @media (max-width: 480px) {
          .team-container {
            padding: 0 1.25rem;
          }

          .team-hero {
            padding: 3.5rem 0 2rem;
          }

          .member-row,
          .member-row.reverse {
            padding: 2rem 0;
          }

          .member-description {
            font-size: 0.98rem;
            line-height: 1.8;
          }

          .vision-line {
            width: 32px;
          }

          .vision-mark {
            font-size: 5.5rem;
            margin-top: 2.5rem;
            height: 2.25rem;
          }
        }
      `}</style>
    </div>
  );
};

export default Team;
