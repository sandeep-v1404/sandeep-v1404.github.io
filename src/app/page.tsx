import { About } from "@/components/sections/about";
import { CaseStudies } from "@/components/sections/case-studies";
import { Contact } from "@/components/sections/contact";
import { Experience } from "@/components/sections/experience";
import { Hero } from "@/components/sections/hero";
import { Projects } from "@/components/sections/projects";
import { Skills } from "@/components/sections/skills";
import { JsonLd } from "@/components/ui";
import { EDUCATION, EXPERIENCE, PROFILE, SKILLS } from "@/lib/content";

const current = EXPERIENCE.find((e) => e.current);

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: PROFILE.name,
  url: PROFILE.siteUrl,
  image: `${PROFILE.siteUrl}${PROFILE.photo}`,
  jobTitle: PROFILE.role,
  email: `mailto:${PROFILE.email}`,
  sameAs: [PROFILE.github, PROFILE.linkedin],
  ...(current && { worksFor: { "@type": "Organization", name: current.company, url: current.url } }),
  alumniOf: { "@type": "CollegeOrUniversity", name: EDUCATION.school, url: EDUCATION.url },
  knowsAbout: SKILLS.flatMap((g) => g.items).slice(0, 20),
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={personJsonLd} />
      <Hero />
      <About />
      <Experience />
      <CaseStudies />
      <Projects />
      <Skills />
      <Contact />
    </>
  );
}
