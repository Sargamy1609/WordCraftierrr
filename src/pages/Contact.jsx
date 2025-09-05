import React from "react";
import Cmain from "../components/Cmain";
import Footer from "../components/Footer";
import CForm from "../components/CForm";
import Address from "../components/Address";

const Contact = () => {
  return <div className="overflow-hidden">
    <Cmain />
    <CForm />
    <Address/>
    <Footer />
  </div>;
};

export default Contact;
