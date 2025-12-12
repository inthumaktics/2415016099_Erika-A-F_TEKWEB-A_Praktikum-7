import Header from "../src/components/Header";
import Hero from "../src/components/Hero";
import FourPillars from "../src/components/FourPillars";
import Schedule from "../src/components/Schedule";
import Programs from "../src/components/Programs";
import Showcase from "../src/components/Showcase";
import Testimonials from "../src/components/Testimonials";
import Footer from "../src/components/Footer";
import "../src/index.css";

export default function Page() {
    return (
        <div className="min-h-screen bg-white">
            <Header />
            <Hero />
            <FourPillars />
            <Schedule />
            <Programs />
            <Showcase />
            <Testimonials />
            <Footer />
        </div>
    );
}
