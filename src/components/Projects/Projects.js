import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import ProjectCard from "./ProjectCards";
import Particle from "../Particle";
import leaf from "../../Assets/Projects/leaf.png";

import editor from "../../Assets/Projects/codeEditor.png";
import chatify from "../../Assets/Projects/chatify.png";
import indoc from "../../Assets/Projects/indoc.png";
import crai from "../../Assets/Projects/crai.png";
import itzo from "../../Assets/Projects/itzo.png";
import atc from "../../Assets/Projects/atc.png";
import gii from "../../Assets/Projects/gii.png";

import bitsOfCode from "../../Assets/Projects/blog.png";
import itask from "../../Assets/Projects/itask.png";
import portfolio from "../../Assets/Projects/portfolio.png";

function Projects() {
  return (
    <Container fluid className="project-section">
      <Particle />
      <Container>
        <h1 className="project-heading">
          My Recent <strong className="purple">Works </strong>
        </h1>
        <p style={{ color: "white" }}>
          Here are a few projects I've worked on recently.
        </p>
         <Row style={{ justifyContent: "center", paddingBottom: "10px" }}>
         <Col md={4} className="project-card">
            <ProjectCard
              imgPath={indoc}
              isBlog={false}
              title="InDoc"
              description="Built a full-stack AI SaaS application with a RAG pipeline over      user-uploaded PDFs (up to 32MB), generating structured LLM summaries with LangChain and OpenAI GPT-4o. Improved reliability with exponential-backoff retries and an automatic Gemini fallback on OpenAI rate limits.Integrated Clerk authentication, Stripe subscription billing, UploadThing file handling and PostgreSQL storage with Next.js server actions."
              ghLink="https://github.com/abhishekc2005/InDoc"
              demoLink="https://indoc-eight.vercel.app/"
            />
          </Col>

           <Col md={4} className="project-card">
            <ProjectCard
              imgPath={crai}
              isBlog={false}
              title="CodeReviewAI"
              description="Developed a full-stack AI code review platform that checks multiple programming languages for bugs, security issues,performance bottlenecks and edge cases using LLM integration.Built GitHub repository analysis and AI code correction, with syntax-highlighted editing and before-and-after comparison.Implemented JWT authentication (bcrypt, HTTP-only cookies), time-limited password reset via Resend and per-user AI usage limits."
              ghLink="https://github.com/abhishekc2005/CodeReviewAI"
              demoLink="https://codereviewai-pi.vercel.app/"
            />
          </Col>

           <Col md={4} className="project-card">
            <ProjectCard
              imgPath={itzo}
              isBlog={false}
              title="ItzoFood"
              description="Built a live full-stack MERN platform with six modules, including Food Delivery, Quick Commerce and HRMS/EMS(workforce management), as part of my work at Appzeto,Designed a unified, scalable architecture serving multiple product lines under a single platform,Integrated Redis for performance, Firebase for notifications and Cloudinary for media management.this is a part of my work at appzeto indore, the live website has real users with live restaurants and sellers and the playstore web app has 100 plus downloads and also available on apple store, the itzo business aims to compete with market monopolies and expand services to local cities and villages in india by onbording their existing restaurants"
              ghLink="https://github.com/Armylover2002/itzo"
              demoLink="https://itzofood.com/"
            />
          </Col>

           <Col md={4} className="project-card">
            <ProjectCard
              imgPath={atc}
              isBlog={false}
              title="Avika Trading Company"
              description="Built a live business website for avika trading company which delivers premium quality natural honey products,with a fully functional contact system for customer enquiries and bulk orders.Built using reactjs and typescript and emailjs.The website is being used by the business to share details with their customers and receive orders and easy contact and communication"
              ghLink="https://github.com/abhishekc2005/Avika-Trading-Company"
              demoLink="https://avikatradingcompany.vercel.app/"
            />
          </Col>

           <Col md={4} className="project-card">
            <ProjectCard
              imgPath={gii}
              isBlog={false}
              title="Global Indians Info"
              description="Built a live digital media platform for the global indian community designed especially for NRIs , to deliver news, stories and insights and community driven content , writers can publish articles on NRI news , lifestyle , business , culture and careers delivered in a magazine style experience, built using nextjs and typescript and mysql and docker.This webiste was built by me as part of my remote internship at a uk based foreign startup-PrabishaConsultingCompanyUk,London"
              ghLink="https://github.com/abhishekc2005/globalindiansinfo"
              demoLink="https://globalindiansinfo.com/"
            />
          </Col>


       
          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={chatify}
              isBlog={false}
              title="FundCup"
              description="A creator-focused crowdfunding platform built with Next.js and NextAuth (GitHub OAuth). Features a personalized creator dashboard to manage profiles and funding, secure payments via Razorpay, and reliable data storage using MongoDB, all wrapped in a clean, responsive UI."
              ghLink="https://github.com/abhishekc2005/FundCup"
              demoLink="https://fundcup.vercel.app/"
            />
          </Col>

            <Col md={4} className="project-card">
            <ProjectCard
              imgPath={leaf}
              isBlog={false}
              title="PassOp"
              description="Developed a full-stack MERN password manager enabling users to securely store,edit,delete and copy credentials. Built responsive frontend using React(Vite) and Tailwind CSS with real-time feedback via React Toastify. Designed RESTful APIs using Express.js and integrated MongoDb Atlas for persistent data storage."
              ghLink="https://github.com/abhishekc2005/PassOp-Client"
              demoLink="https://pass-op-client.vercel.app/"
            />
          </Col>

           <Col md={4} className="project-card">
            <ProjectCard
              imgPath={portfolio}
              isBlog={false}
              title="Personal Portfolio Website"
              description="A React + Bootstrap powered personal portfolio showcasing my work, resume, projects, certifications, GitHub activity, and contact links in a clean, responsive layout."
              ghLink="https://github.com/abhishekc2005/acdevportfolio"
              demoLink="https://acdevportfolio.vercel.app/"
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={bitsOfCode}
              isBlog={false}
              title="Bittree"
              description="A full-stack Linktree-style platform built with Next.js to manage and share social links in one place. Features a modern, responsive UI using Tailwind CSS, dynamic routing with unique user handles, and profile customization including image upload and bio management."
              ghLink="https://github.com/abhishekc2005/bittree"
              demoLink="https://bittreeapp.vercel.app/"
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={editor}
              isBlog={false}
              title="Bitlinks"
              description="Built a privacy-focused URL shortener enabling instant link generation without user tracking. Developed fast,minimal UI using Next.js and Tailwind CSS with MongoDb Atlas for persistence."
              ghLink="https://github.com/abhishekc2005/bitlinks"
              demoLink="https://bitlinks-ivory-pi.vercel.app/"              
            />
          </Col>

        

           <Col md={4} className="project-card">
            <ProjectCard
              imgPath={itask}
              isBlog={false}
              title="iTask"
              description="iTask is a responsive and intuitive To-Do List web application built with React, Vite, and Tailwind CSS. It allows users to add, edit, delete, and manage tasks efficiently, with the ability to mark tasks as completed. The project focuses on clean UI, smooth user experience, and modern frontend best practices, helping reinforce core React concepts and component-based design."
              ghLink="https://github.com/abhishekc2005/iTask"
              demoLink="https://i-task-coral.vercel.app/"
            />
          </Col>

           

        </Row>
      </Container>
    </Container>
  );
}

export default Projects;