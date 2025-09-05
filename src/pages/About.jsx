import React from "react";
import Main from "../components/Main";
import Content from "../components/Content";
import Choose from "../components/Choose";
import Footer from "../components/Footer";
import Working from "../components/Working";
import Confused from "../components/Confused";
import Team from "../components/Team";

const About = () => {
  return (
    <div className="overflow-hidden">
      <Main />
      <Content />
      <Choose />
      <Working />
      <Confused />
      {/*<Team />*/}
      <Footer />
    </div>
  );
};

export default About;
