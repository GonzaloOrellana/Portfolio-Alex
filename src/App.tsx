import { motion } from "framer-motion";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { AboutMe } from "./components/AboutMe";
import { SelectedWorks } from "./components/SelectedWorks";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";

function App() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="relative min-h-screen w-screen bg-bg text-text-primary overflow-x-hidden font-body"
    >
      {/* Global Floating Navigation */}
      <Navbar />

      {/* Sections */}
      <Hero />
      <AboutMe />
      <SelectedWorks />
      <Contact />
      <Footer />
    </motion.div>
  );
}

export default App;
