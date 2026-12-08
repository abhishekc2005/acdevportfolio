import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import Particle from "../Particle";
import Github from "./Github";
import Techstack from "./Techstack";
import Aboutcard from "./AboutCard";
import laptopImg from "../../Assets/about.png";
import Toolstack from "./Toolstack";

function About() {
  return (
    <>
      {" "}
      <Particle />
      <Container fluid className="about-section">
        <Container>
          <Row style={{ justifyContent: "center", padding: "10px" }}>
            <Col
              md={7}
              style={{
                justifyContent: "center",
                paddingTop: "30px",
                paddingBottom: "50px",
              }}
            >
              <h1 style={{ fontSize: "2.1em", paddingBottom: "20px" }}>
                Know Who <strong className="purple">I'M</strong>
              </h1>
              <Aboutcard />
            </Col>
            <Col
              md={5}
              style={{ paddingTop: "120px", paddingBottom: "50px" }}
              className="about-img"
            >
              <img src={laptopImg} alt="about" className="img-fluid" />
            </Col>
          </Row>

          <h1 className="project-heading" style={{ paddingBottom: "20px" }}>
            Experience & <strong className="purple">Impact</strong>
          </h1>
          <div className="about-experience-card">
            <div className="about-highlight-row">
              <span className="about-highlight-badge">1+ Year Experience</span>
              <span className="about-highlight-badge">Live Projects</span>
              <span className="about-highlight-badge">
                Real Users (ItzoFood: 100+ Play Store Downloads)
              </span>
              <span className="about-highlight-badge">Client Web Solutions</span>
            </div>
            <p className="about-experience-text">
              I have <strong className="purple">1+ year of experience</strong>{" "}
              building web applications through internships and freelancing,
              delivering <strong className="purple">live projects</strong>{" "}
              used by <strong className="purple">real users</strong>—including{" "}
              <strong className="purple">ItzoFood</strong>, which has{" "}
              <strong className="purple">100+ downloads on the Play Store</strong>
              . By understanding business goals and handling client
              requirements end-to-end, I focus on solving real-world problems
              with reliable{" "}
              <strong className="purple">client web solutions</strong>.
            </p>
          </div>

          <h1 className="project-heading">
            Professional <strong className="purple">Skillset </strong>
          </h1>

          <Techstack />

          <h1 className="project-heading">
            <strong className="purple">Tools</strong> I use
          </h1>
          <Toolstack />

          <Github />
        </Container>
      </Container>
    </>
  );
}

export default About;