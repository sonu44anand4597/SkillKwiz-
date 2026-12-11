import Banner from "@/components/banner";
import AuthenticateSkillsSection from "@/components/authenticate-skills-section";
import WhyChooseSection from "@/components/why-choose-section";
import LoginSection from "@/components/login-section";
import TestimonialsSection from "@/components/testimonials-section";
import VideoShowcase from "@/components/video-showcase";

export default function HomePage() {
  return (
    <>
      <Banner />
      <AuthenticateSkillsSection />
      <VideoShowcase />
      <WhyChooseSection />
      <TestimonialsSection />
      <LoginSection />
    </>
  );
}
