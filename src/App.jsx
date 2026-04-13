import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";

export default function App() {
  return (
      <div style={{ background: "#0a0f1c", color: "white", minHeight: "100vh" }}>
            <Header />
                  <Hero />
                        <About />
                              <Projects />
                                  </div>
                                    );
                                    }