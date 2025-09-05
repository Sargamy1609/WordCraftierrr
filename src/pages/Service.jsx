import React from "react";
import Smain from "../components/Smain";
import Footer from "../components/Footer";
import Services from "../components/Services";
import Working from "../components/Working";
import Ready from "../components/Ready";
import Questions from "../components/Questions";
import SForm from "../components/SForm"; 

const Service = () => {
  return <div className="overflow-hidden">
    <Smain />
    <Services />
    <SForm />
    <Working />
    <Ready />
    {/*<Questions />*/}
    <Footer />
  </div>;
};

export default Service;
