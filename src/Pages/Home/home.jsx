import React from "react";
import ContactSection from "../../Components/ContactUsc/contact-us";
import FAQs from "../../Components/FAQ/FAQ";
import Testimonials from "../../Components/Testimonials1/Testimonials";
export default function Home() {
  return (
    <>
      <h1>Home Page</h1>

       <ContactSection
      onSubmit={async (formData) => {
        console.log("Contact form:", formData);
      }}
    />
    <Testimonials/>
      <FAQs />
    </>
  );
}
