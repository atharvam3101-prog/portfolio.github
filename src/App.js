import React, { createContext, useContext, useEffect, useState, lazy, Suspense } from "react";
import "./Styles.css";


const ThemeContext = createContext();
const useTheme = () => useContext(ThemeContext);

const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState(() => localStorage.getItem("theme") || "light");
  useEffect(() => {
    localStorage.setItem("theme", theme);
    document.documentElement.className = theme;
  }, [theme]);
  return (
    <ThemeContext.Provider value={{ theme, toggle: () => setTheme(t => (t === "light" ? "dark" : "light")) }}>
      {children}
    </ThemeContext.Provider>
  );
};

// Lazy sections
const Projects = lazy(() => Promise.resolve({ default: ProjectsSection }));

export default function App() {
  return (
    <ThemeProvider>
      <Layout />
    </ThemeProvider>
  );
}

function Layout() {
  const { toggle, theme } = useTheme();
  return (
    <div className="min-h-screen bg-background text-foreground transition-colors">
      <header className="sticky top-0 z-10 backdrop-blur bg-background/80 border-b">
        <nav className="max-w-5xl mx-auto flex items-center justify-between p-4">
          <h1 className="text-xl font-bold">HI, I AM ATHARVA</h1>
          <div className="flex gap-3">
            <a href="#projects">Projects</a>
            <a href="#skills">Skills</a>
            <a href="#contact">Contact</a>
            <button onClick={toggle} className="px-3 py-1 rounded border">{theme === "light" ? "Dark" : "Light"}</button>
          </div>
        </nav>
      </header>

      <main className="max-w-5xl mx-auto p-6 space-y-16">
        <About />
        <Suspense fallback={<div>Loading projects…</div>}>
          <Projects />
        </Suspense>
        <Skills />
        <Resume />
        <Contact />
      </main>

      <footer className="text-center p-6 opacity-70">© {new Date().getFullYear()} Atharva Mhatre</footer>
    </div>
  );
}

function About() {
  return (
    <section className="space-y-3">
      <h2 className="text-3xl font-semibold">About Me</h2>
      <p>I am a React developer building modern, responsive web applications.</p>
    </section>
  );
}

function ProjectsSection() {
  return (
    <section id="projects" className="space-y-6">
      <h2 className="text-3xl font-semibold">Projects</h2>

      <div className="grid md:grid-cols-2 gap-6">
        <ProjectCard
          title="Currency Converter"
          description="Currency converter using Fetch API with live exchange rates."
          component={<CurrencyConverter />}
        />
      </div>
    </section>
  );
}


function ProjectCard({ title, description, component }) {
  return (
    <div className="rounded-2xl border p-4 shadow">
      <h3 className="text-xl font-medium">{title}</h3>
      <p className="mb-3">{description}</p>
      {component}
    </div>
  );
}

function CurrencyConverter() {
  const [amount, setAmount] = useState(1);
  const [from, setFrom] = useState("USD");
  const [to, setTo] = useState("INR");
  const [result, setResult] = useState(null);

  useEffect(() => {
    fetch(`https://api.exchangerate-api.com/v4/latest/${from}`)
      .then(res => res.json())
      .then(data => {
        const rate = data.rates[to];
        setResult((amount * rate).toFixed(2));
      })
      .catch(console.error);
  }, [amount, from, to]);

  return (
    <div className="space-y-3">
      <input
        type="number"
        value={amount}
        onChange={e => setAmount(e.target.value)}
        className="border p-1 w-full"
        placeholder="Amount"
      />

      <div className="flex gap-2">
        <select value={from} onChange={e => setFrom(e.target.value)}>
          <option>USD</option>
          <option>INR</option>
          <option>EUR</option>
        </select>

        <select value={to} onChange={e => setTo(e.target.value)}>
          <option>INR</option>
          <option>USD</option>
          <option>EUR</option>
        </select>
      </div>

      {result && (
        <p className="font-medium">
          Converted Amount: {result} {to}
        </p>
      )}
    </div>
  );
}


function Skills() {
  return (
    <section id="skills" className="space-y-3">
      <h2 className="text-3xl font-semibold">Skills</h2>
      <div className="flex flex-wrap gap-2">
        {["React", "JavaScript", "HTML", "CSS", "Context API"].map(s => (
          <span key={s} className="px-3 py-1 rounded-full border">{s}</span>
        ))}
      </div>
    </section>
  );
}

function Resume() {
  return (
    <section className="space-y-3">
      <h2 className="text-3xl font-semibold">Resume</h2>
      <a href="/resume.pdf" className="underline">Download Resume</a>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="space-y-3">
      <h2 className="text-3xl font-semibold">Contact</h2>
      <p>Email:Atharvam3101@gmail.com</p>
    </section>
  );
}
