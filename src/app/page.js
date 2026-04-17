"use client";

import Image from "next/image";
import { useState } from "react";

export default function Home() {
  const [showBlogModal, setShowBlogModal] = useState(false);

  return (
    <>
      <main className="page">
        <header className="topbar">
          <div className="container navbar">
            <a href="/" className="brand">
              <Image
                src="/SOLUTION.png"
                alt="Solution"
                width={90}
                height={90}
                className="brand-logo"
                priority
              />
              <div className="brand-text">
                <h2>SOLUTION</h2>
                <p>Tuition and Edutech</p>
              </div>
            </a>

            <nav className="nav-links">
              <a href="#courses">Courses</a>
              <a href="#testimonials">Testimonials</a>
              <a href="#technology">Technology</a>
              <a href="#footer">About Us</a>
              <button
                type="button"
                className="nav-blog-btn"
                onClick={() => setShowBlogModal(true)}
              >
                Blog
              </button>
            </nav>

            
          </div>
        </header>

        <section className="hero">
          <div className="hero-overlay"></div>

          <div className="container hero-content">
            <div className="hero-text">
              <p className="hero-kicker">Unlock your potential</p>
              <h1>Master the Future of Learning.</h1>
              <p className="hero-description">
                Access best educational support, personal mentoring, and
                technology-driven learning with SOLUTION. Your path to academic
                excellence starts here.
              </p>
              <div className="hero-actions">
                <a href="#courses" className="primary-btn">
                  Explore Our Courses
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="pillars-section" id="technology">
          <div className="container">
            <div className="pillars-full">
              <h2 className="section-title">Our Core Pillars</h2>

              <div className="pillars-cards">
                <div className="pillar-card">
                  <div className="pillar-icon-svg">
                    <svg viewBox="0 0 64 64" aria-hidden="true">
                      <path d="M12 16h18c6 0 10 2 14 6V50c-4-3-8-4-14-4H12z" />
                      <path d="M52 16H34c-6 0-10 2-14 6V50c4-3 8-4 14-4h18z" />
                      <path d="M32 22v24" />
                    </svg>
                  </div>
                  <h3>Expert Curricula</h3>
                  <p>
                    Structured learning modules designed to strengthen concepts,
                    improve grades, and build confidence in every subject.
                  </p>
                </div>

                <div className="pillar-card">
                  <div className="pillar-icon-svg">
                    <svg viewBox="0 0 64 64" aria-hidden="true">
                      <rect x="10" y="14" width="44" height="28" rx="2" />
                      <path d="M24 50h16" />
                      <path d="M20 46h24" />
                      <path d="M18 22h28" />
                      <path d="M18 28h18" />
                    </svg>
                  </div>
                  <h3>Adaptive Learning Platform</h3>
                  <p>
                    Modern teaching methods, guided practice, revision support,
                    and smart academic tracking for better performance.
                  </p>
                </div>

                <div className="pillar-card">
                  <div className="pillar-icon-svg">
                    <svg viewBox="0 0 64 64" aria-hidden="true">
                      <circle cx="32" cy="32" r="20" />
                      <path d="M12 32h40" />
                      <path d="M32 12c6 6 9 13 9 20s-3 14-9 20c-6-6-9-13-9-20s3-14 9-20z" />
                      <path d="M18 22c4 3 9 4 14 4s10-1 14-4" />
                      <path d="M18 42c4-3 9-4 14-4s10 1 14 4" />
                    </svg>
                  </div>
                  <h3>Global-Ready Skills</h3>
                  <p>
                    More than tuition — we focus on communication, discipline,
                    critical thinking, and future-ready development.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="priority-section">
          <div className="container priority-wrap">
            <h2>Our Priority</h2>
            <h3>Empowerment through technology</h3>
            <p>
              We combine quality educational content, personal mentoring, and
              digital support systems to create a smarter learning experience for
              every student.
            </p>
          </div>
        </section>

        <section className="testimonial-section" id="testimonials">
          <div className="container testimonial-grid">
            <div className="featured-testimonial">
              <h2 className="section-title light">Testimonial</h2>

              <div className="featured-testimonial-content">
                <div className="featured-avatar"></div>

                <div>
                  <p className="quote">
                    “We focus on
                    building strong concepts with personalized attention for
                    every student. Our goal is to make learning simple,
                    effective, and confidence-boosting for all.”
                  </p>
                  <h3>Shyma</h3>
                  <p className="designation">Director & Teacher</p>
                </div>
              </div>
            </div>

            <div className="testimonial-list">
              <h2 className="section-title">Testimonial</h2>

              <div className="testimonial-cards">
                <div className="mini-testimonial">
                  <p>
                    “I am proud to be a teacher at Solution Tuition Centre,
                    where quality education and student success are our top
                    priorities. We focus on building strong concepts and
                    confidence in every student, and it is truly rewarding to
                    see them grow and achieve their goals.”
                  </p>
                  <div className="mini-user">
                    <div className="mini-avatar1"></div>
                    <div>
                      <h4>Aishwarya</h4>
                      <span>Tutor</span>
                    </div>
                  </div>
                </div>

                <div className="mini-testimonial">
                  <p>
                    “Solution Tuition Center provided me  clear guidance and consistent support, which helped me strengthen my concepts in mathematics and physics and stay on track with my studies. Their teaching experience and guidence played a major role in helping me achieve 98.4% in my CBSE Class 10 board exams”
                  </p>
                  <div className="mini-user">
                    <div className="mini-avatar2"></div>
                    <div>
                      <h4>Adhikrishna</h4>
                      <span>Student</span>
                    </div>
                  </div>
                </div>

                <div className="mini-testimonial">
                  <p>
                    “Adhi didn’t go for tuition up to Class 9, but when i came to know that he struggled with Maths and Physics in Class 9 so i searched for a good tuition and found solution tution center. Their excellent support, their way of coaching and consistent tests, and their well experienced faculties helped him to get excellent marks in his class 10 board examination ”
                  </p>
                  <div className="mini-user">
                    <div className="mini-avatar3"></div>
                    <div>
                      <h4>Binesh Babu</h4>
                      <span>Parent</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="courses-section" id="courses">
          <div className="container">
            <div className="section-head">
              <h2 className="section-title">Our Courses</h2>
              <p>
                Carefully designed learning support for students, academic
                growth, foundation building, and exam confidence.
              </p>
            </div>

            <div className="course-grid">
              <div className="course-card">
                <h3>Classes 4 to 8</h3>
                <p>
                  Science, Maths, Social, language support, revision practice.
                </p>
              </div>

              <div className="course-card">
                <h3>Classes 9 to 10</h3>
                <p>
                  Physics, Chemistry, Biology, Maths, Social Science,
                  exam-focused preparation.
                </p>
              </div>

              <div className="course-card">
                <h3>Skill Courses</h3>
                <p>
                  Spoken English, general knowledge, discipline building, and
                  personality improvement.
                </p>
              </div>
            </div>
          </div>
        </section>

        <footer className="footer" id="footer">
          <div className="container footer-grid">
            <div>
              <h3>Contact Us</h3>
              <p>+91 94001 70340</p>
              <p>+91 88481 52337</p>
              <p>solution.info34@gmail.com</p>
            </div>

            <div>
              <h3>Address</h3>
              <p>
                Crown Plaza Building, Opp. Pariyaram Police Station, Kannur,
                Kerala
              </p>
            </div>

            <div>
              <h3>Social Media</h3>
              <a href="/">Facebook</a>
              <a
                href="https://www.instagram.com/solution_tuitions?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw=="
                target="_blank"
                rel="noreferrer"
              >
                Instagram
              </a>
              <a
                href="https://wa.me/919400170340"
                target="_blank"
                rel="noreferrer"
              >
                WhatsApp
              </a>
            </div>

            <div>
              <h3>Sitemap</h3>
              <a href="#courses">Courses</a>
              <a href="#testimonials">Testimonials</a>
              <a href="#technology">Technology</a>
              <a href="#footer">About Us</a>
            </div>
          </div>

          <div className="container footer-bottom">
            <p>© 2026 Solution. All rights reserved.</p>
          </div>
        </footer>
      </main>

      {showBlogModal && (
        <div
          className="modal-overlay"
          onClick={() => setShowBlogModal(false)}
        >
          <div
            className="blog-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="modal-close"
              onClick={() => setShowBlogModal(false)}
              aria-label="Close blog modal"
            >
              ×
            </button>

            <h2>SOLUTION</h2>

            <p>
              <strong>Solution Tuitions</strong> is built with a simple mission
              — to make quality education accessible, structured, and
              result-oriented for every student. With a strong focus on concept
              clarity rather than rote learning, the centre provides
              personalized attention, ensuring that each student progresses at
              their own pace. From Classes 4 to 10, subjects are taught in a
              simplified, easy-to-understand manner, helping students build
              confidence and perform better academically. The learning
              environment is designed to be engaging, supportive, and
              consistent, making it easier for students to stay motivated
              throughout their academic journey.
            </p>

            <p>
              Beyond regular tuition, Solution is evolving into a complete
              learning ecosystem by introducing skill-based courses like spoken
              English, general knowledge, and personality development. With
              plans to integrate a digital app, students will soon be able to
              access structured video lessons, quizzes, and progress tracking
              anytime, anywhere. This hybrid approach of offline strength and
              online flexibility ensures that students not only score well in
              exams but also develop real-world skills needed for the future.
            </p>
          </div>
        </div>
      )}
    </>
  );
}