import Header from "../components/Header";
import Hero from "../components/Hero";
import Categories from "../components/Categories";
import About from "../components/About";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-black">
      <Header />
      <Hero />
      <Categories />
      <About />
      <Footer />
    </main>
  );
}
