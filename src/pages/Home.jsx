import React from "react";
import Hero from "../components/Hero";
import Services from "../components/Services";
import Content from "../components/Content";
import Consultation from "../components/Consultation";
import Projects from "../components/Projects";
import Map from "../components/Map";
import Feedback from "../components/Feedback";
import Blog from "../components/Blog";
import Footer from "../components/Footer";

const Home = () => {
  return (
    <div className="overflow-hidden">
      <Hero />
      <Services />
      <Content />
      {/* <Consultation /> */}
      {/* <Projects /> */}
      {/* <Map /> */}
      <Feedback />
      {/*<Blog />*/}
      <Footer />
    </div>
  );
};

export default Home;
