import React from "react";
import Hero from "../components/Hero";
import About from "../components/About";
import Properties from "../components/Properties";
import Rooms from "../components/Rooms";
import Escursioni from "../components/Escursioni";
import Blog from "../components/Blog";
import Reviews from "../components/Reviews";
import BookingForm from "../components/BookingForm";
import Contact from "../components/Contact";

export default function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <Properties />
      <Rooms />
      <Escursioni />
      <Blog />
      <Reviews />
      <BookingForm />
      <Contact />
    </>
  );
}
