import Footer from "@/components/Footer";
import Certifications from "../components/Certifications";
import Contact from "../components/Contact";
import Experience from "../components/Experience";
import Hero from "../components/Hero";
import Nav from "../components/Nav";
import Projects from "../components/Projects";
import Section from "../components/Section";
import Stack from "../components/Stack";
import {
  certifications,
  experience,
  profile,
  projects,
  stack,
} from "../data/portfolio";
import { Suspense } from "react";

export default function Home() {
  const sections = [
    {
      id: "projects",
      title: "projects",
      show: projects.length > 0,
      body: <Projects />,
    },
    { id: "stack", title: "stack", show: stack.length > 0, body: <Stack /> },
    {
      id: "experience",
      title: "experience",
      show: experience.length > 0,
      body: <Experience />,
    },
    {
      id: "certifications",
      title: "certifications",
      show: certifications.length > 0,
      body: <Certifications />,
    },
    {
      id: "contact",
      title: "say hello",
      show: true,
      body: <Contact email={profile.email} />,
    },
  ].filter((s) => s.show);

  const items = sections.map((s) => ({ label: s.title, href: `#${s.id}` }));

  return (
    <>
      <Nav name={profile.name} items={items} />
      <main className="mx-auto max-w-180 px-5">
        <Hero />
        {sections.map((s, i) => (
          <Section key={s.id} id={s.id} index={i + 1} title={s.title}>
            {s.body}
          </Section>
        ))}
      </main>
      <Suspense>
        <Footer name={profile.name} />
      </Suspense>
    </>
  );
}
