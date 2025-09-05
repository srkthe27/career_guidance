import React, { useRef } from "react";
import { Container } from "react-bootstrap";
import "./LandingPage.css"; // Ensure to add styles for the chatbot button

interface LandingPageProps {
  onJobClick: (job: string) => void; // Define the type for onJobClick prop
}

const jobs = [
  { job: "Doctor", image: "/src/components/images/Doctor.png" },
  { job: "Engineer", image: "/src/components/images/Engineer.png" },
  { job: "Soldier", image: "/src/components/images/Soldier.png" },
  { job: "Scientist", image: "/src/components/images/Scientist.png" },
  { job: "Professor", image: "/src/components/images/Professor.png" },
  { job: "Lawyer", image: "/src/components/images/Lawyer.png" },
];

const LandingPage: React.FC<LandingPageProps> = ({ onJobClick }) => {
  // Ref to the bubble container
  const bubbleRef = useRef<HTMLDivElement>(null);

  const handleStartClick = () => {
    if (bubbleRef.current) {
      // Scroll to the bubble container
      bubbleRef.current.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleChatbotClick = () => {
    // Logic to open the chatbot page/modal
    console.log("Chatbot opened! 🚀");
    // Navigate to the chatbot or trigger chatbot modal
    // window.location.href = "/chatbot"; // If routing to a new page
  };

  return (
    <Container className="landing-page">
      {/* Interactive Introduction Section */}
      <pre></pre>
      <pre></pre>
      <pre></pre>
      <pre></pre>
      <pre></pre>
      <pre></pre>
      <pre></pre>

      <div className="intro-section">
        <h2>✨ Welcome to Your Amazing Career Adventure! 🌍</h2>
        <p>
          Hey there, <span className="highlight">young explorers</span>! 🕵️‍♂️🕵️‍♀️
          Ready to dive into the world of{" "}
          <span className="highlight">exciting careers</span>? Whether you want
          to be a <span className="highlight">heroic doctor</span>, an{" "}
          <span className="highlight">awesome engineer</span>, a{" "}
          <span className="highlight">brave soldier</span>, a{" "}
          <span className="highlight">super scientist</span>, a{" "}
          <span className="highlight">knowledgeable professor</span>, or a{" "}
          <span className="highlight">sharp lawyer</span> – there’s so much to
          discover here!
        </p>
        <p>
          Sometimes, thinking about your future can be a bit like a puzzle 🧩,
          right? But don’t worry, we’re here to help you put all the pieces
          together! Explore different career paths, learn what makes each one
          unique, and find out what it takes to follow your dreams! 🌠
        </p>
        <p>
          Along the way, you’ll uncover the secrets to becoming a true
          professional and the <span className="highlight">super skills</span>{" "}
          you’ll need! So, are you ready to{" "}
          <span className="highlight">embark</span> on your career adventure?
          Let’s go! 🚀
        </p>
        <button className="start-button" onClick={handleStartClick}>
          Click Here to Start Your Journey! 🌈
        </button>
      </div>

      {/* Chatbot Button Section */}
      <div className="chatbot-button-container">
        <button className="chatbot-button" onClick={handleChatbotClick}>
          💬 Ask Our Chatbot! 🤖
        </button>
      </div>

      {/* Career Bubbles Section */}
      <div className="bubble-container" ref={bubbleRef}>
        {jobs.map((job, index) => (
          <div
            key={index}
            className="bubble"
            onClick={() => onJobClick(job.job)}
          >
            <img src={job.image} alt={job.job} className="bubble-image" />
          </div>
        ))}
      </div>
    </Container>
  );
};

export default LandingPage;
