import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FadeInOnScroll,
  SlideInFromLeft,
  StaggerContainer,
} from "../animations/ScrollAnimations";
import styles from "./Team.module.css";
import slidingBtn from "/assets/slidingBtn.svg";

const Team = () => {
  // const [currentPair, setCurrentPair] = useState(0);

  // const teamMembers = [
  //   {
  //     name: "J. Naveen Reddy",
  //     title: "Founder and Managing Partner",
  //     image: "/assets/IMG_3075.jpeg",
  //   },
  //   {
  //     name: "Chand Arora",
  //     title: "Founding Partner",
  //     image: "/assets/nikhil.jpg",
  //   },
  //   {
  //     name: "Sanket Shah",
  //     title: "Head of Design and Strategy",
  //     image: "/assets/IMG_3069.jpeg",
  //   },
  //   // {
  //   //   name: "Varun Mukherjee",
  //   //   title: "Founder's Office",
  //   //   image: "/assets/IMG_3073.jpeg",
  //   // },
  // ];

  // const handlePrevious = () => {
  //   setCurrentPair((prev) => (prev === 0 ? 1 : 0));
  // };

  // const handleNext = () => {
  //   setCurrentPair((prev) => (prev === 0 ? 1 : 0));
  // };

  // const leftIndex = currentPair * 2;
  // const rightIndex = currentPair * 2 + 1;

  const [currentPair, setCurrentPair] = useState(0);

  const teamMembers = [
    {
      name: "J. Naveen Reddy",
      title: "Founder and Managing Partner",
      image: "/assets/IMG_3075.jpeg",
    },
    {
      name: "Chand Arora",
      title: "Founding Partner",
      image: "/assets/nikhil.jpg",
    },
    {
      name: "Sanket Shah",
      title: "Head of Design and Strategy",
      image: "/assets/IMG_3069.jpeg",
    },
  ];

  const totalPairs = Math.ceil(teamMembers.length / 2);

  const handlePrevious = () => {
    setCurrentPair((prev) => (prev === 0 ? totalPairs - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentPair((prev) => (prev === totalPairs - 1 ? 0 : prev + 1));
  };

  const leftIndex = currentPair * 2;
  const rightIndex = leftIndex + 1;

  const leftMember = teamMembers[leftIndex];
  const rightMember = teamMembers[rightIndex];

  return (
    <section className={styles.team} id="team">
      <div className="container">
        <SlideInFromLeft delay={0.2} className={styles["team-header"]}>
          <div className={styles["teams-header"]}>
            <h2 className={styles["teams-label"]}>
              OUR TEAM
              <motion.span
                className={styles["teams-line"]}
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.8,
                  delay: 0.4,
                  ease: [0.25, 0.1, 0.25, 1],
                }}
                style={{ transformOrigin: "left" }}
              />
            </h2>
          </div>
          <FadeInOnScroll delay={0.6} yOffset={20}>
            <p className={styles["team-description"]}></p>
          </FadeInOnScroll>
        </SlideInFromLeft>

        <FadeInOnScroll
          delay={0.3}
          duration={1}
          yOffset={50}
          className={styles["team-container"]}
        >
          <motion.button
            className={`${styles["nav-button"]} ${styles["nav-right"]}`}
            onClick={handlePrevious}
            aria-label="Previous team member"
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 400, damping: 15 }}
            style={{ marginTop: "-2rem" }}
          >
            <img
              src={slidingBtn}
              alt="sliding button"
              draggable="false"
              style={{ pointerEvents: "none" }}
            />
          </motion.button>

          <div className={styles["team-content"]}>
            <AnimatePresence mode="wait">
              <motion.div
                className={styles["team-layout"]}
                key={currentPair}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
              >
                <div>
                  <div className={styles["member-image-container"]}>
                    <img
                      src={leftMember.image}
                      alt={leftMember.name}
                      className={styles["member-image"]}
                    />
                  </div>
                </div>

                <div className={styles["member-name-title-left"]}>
                  <div className={styles["member-info"]}>
                    <h3 className={styles["member-name"]}>{leftMember.name}</h3>
                    <p className={styles["member-title"]}>{leftMember.title}</p>
                  </div>
                </div>

                {rightMember && (
                  <>
                    <div className={styles["member-name-title-right"]}>
                      <div className={styles["member-info-right"]}>
                        <h3 className={styles["member-name"]}>
                          {rightMember.name}
                        </h3>
                        <p className={styles["member-title"]}>
                          {rightMember.title}
                        </p>
                      </div>
                    </div>

                    <div>
                      <div className={styles["member-image-container"]}>
                        <img
                          src={rightMember.image}
                          alt={rightMember.name}
                          className={styles["member-image"]}
                        />
                      </div>
                    </div>
                  </>
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          <motion.button
            className={`${styles["nav-button"]} ${styles["nav-left"]}`}
            onClick={handleNext}
            aria-label="Next team member"
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 400, damping: 15 }}
            style={{ marginTop: "-2rem" }}
          >
            <img
              className={styles["rightBtn"]}
              src={slidingBtn}
              alt="sliding button"
              draggable="false"
              style={{ pointerEvents: "none" }}
            />
          </motion.button>
        </FadeInOnScroll>
      </div>
    </section>
  );
};

export default Team;
