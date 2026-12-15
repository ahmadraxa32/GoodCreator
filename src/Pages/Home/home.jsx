import React from "react";
import FAQs from "../../Components/FAQ/FAQ";
import Testimonials from "../../Components/Testimonials1/Testimonials";
import ReusableContactSection from "../../Components/ContactUsc/contact-us";
export default function Home() {
  return (
    <>
      <h1>Home Page</h1>
<ReusableContactSection
  layout="split"
  theme="light"
  className="contact-page"
  showInfo={true}

  eyebrow="GET IN TOUCH"
  title="Have a project in mind? Let's make it happen."
  subtitle="Let's build something great together."
  description="Tell us about your project, and our team will get back to you shortly."

  contactInfo={{
    email: "info@wellcreator.com",
    hours: "Monday – Friday, 9:00 AM – 6:00 PM",
    offices: [
      {
        name: "Head Office",
        country: "Pakistan",
        address:
          "Office #1, G-Floor, Building #43, Street #9, Shama Road, Ichhra, Lahore, Punjab 54600",
        phones: [
          {
            label: "Landline",
            value: "042-37583100",
            href: "+924237583100",
          },
          {
            label: "Mobile",
            value: "0323-4022301",
            href: "+923234022301",
          },
        ],
      },
      {
        name: "UK Office",
        country: "United Kingdom",
        address: "93 Bennetts Castle Lane, Dagenham, England, RM8 3YB",
        phones: [
          {
            label: "Phone",
            value: "+44 7354 473871",
            href: "+447354473871",
          },
        ],
      },
    ],
  }}

  responseTime="Our team usually responds within 24 business hours."

  fields={[
    {
      name: "fullName",
      label: "Full Name",
      type: "text",
      placeholder: "Enter your full name",
      required: true,
      autoComplete: "name",
    },
    {
      name: "email",
      label: "Email Address",
      type: "email",
      placeholder: "you@example.com",
      required: true,
      autoComplete: "email",
    },
    {
      name: "phone",
      label: "Phone Number",
      type: "phone",
      placeholder: "Enter your phone number",
      required: true,
      country: "pk",
      preferredCountries: ["pk", "ae", "sa", "gb", "us"],
    },
    {
      name: "service",
      label: "Interested In",
      type: "select",
      placeholder: "Select a service",
      required: true,
      options: [
        "Website Development",
        "Mobile App Development",
        "Custom Software Development",
        "SaaS Development",
        "eCommerce Development",
        "UI/UX Design",
        "SEO & Digital Marketing",
        "Other",
      ],
    },
    {
      name: "budget",
      label: "Project Budget",
      type: "select",
      placeholder: "Select your budget",
      required: false,
      options: [
        "Under $1,000",
        "$1,000 – $5,000",
        "$5,000 – $10,000",
        "$10,000 – $25,000",
        "$25,000+",
      ],
    },
    {
      name: "message",
      label: "Tell us about your project",
      type: "textarea",
      placeholder: "Describe your project requirements...",
      required: true,
      fullWidth: true,
      rows: 5,
      minLength: 10,
      maxLength: 2000,
    },
  ]}

  initialValues={{
    fullName: "",
    email: "",
    phone: "",
    service: "",
    budget: "",
    message: "",
  }}

  formTitle="Send us a message"
  formSubtitle="Fill in the details below and we'll contact you."
  submitText="Send Message"
  successTitle="Thank you for contacting us!"
  successMessage="Your enquiry has been received successfully."
  consentText="I agree to the processing of my personal information so Wellcreator can respond to my enquiry."
  privacyHref="/privacy-policy/"

  onSubmit={async (formData) => {
    console.log("Contact form:", formData);
  }}
/>
    <Testimonials/>
      <FAQs />
    </>
  );
}
