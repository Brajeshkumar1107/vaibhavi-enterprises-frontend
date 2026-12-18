
import Navbar from "../../components/Navbar/Navbar";
import Hero from "../../components/Hero/Hero";
import About from "../../components/About/About";
import Product from "../../components/Product/Product";
import Documents from "../../components/Document/Document";
import Contact from "../../components/Contact/Contact";
import Footer from "../../components/Footer/Footer";

function Home() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <About />
        <Product />
        <Documents />
        <Contact />
      </main>
          <Footer />
    </>
  );
}

export default Home;
