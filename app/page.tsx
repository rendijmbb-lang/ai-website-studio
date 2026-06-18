import Navbar from "@/components/Navbar";
import Background from "@/components/Background";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import TopStudents from "@/components/TopStudents";
import FeaturedProjects from "@/components/FeaturedProjects";
import CourseModules from "@/components/CourseModules";
import Testimonials from "@/components/Testimonials";
import Pricing from "@/components/Pricing";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden">
      <Background />
      <Navbar />
      <Hero />
      <Stats />
      <TopStudents />
      <FeaturedProjects />
      <CourseModules />
      <Testimonials />
      <Pricing />
      <Footer />
    </main>
  );
}
