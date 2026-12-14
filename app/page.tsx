import { Download, Github, Mail, MapPin, Phone } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

import { ThemeToggle } from "@/components/theme-toggle"
import { Reveal } from "@/components/reveal"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

const skills = [
  {
    title: "Development & Architecture",
    items: ["React", "React Native", "Node.js", "Python", "JavaScript", "R"],
  },
  {
    title: "DevOps & Cloud",
    items: ["Docker", "CapRover", "AWS", "Vultr", "Linux", "Git"],
  },
  {
    title: "Databases",
    items: ["PostgreSQL", "MySQL", "Data Modeling", "Normalization"],
  },
  {
    title: "Tools & Security",
    items: ["GitHub", "VS Code", "Postman", "Arduino / IoT", "Ethical Hacking"],
  },
]

const experience = [
  {
    company: "Safe Comercial",
    position: "Systems Engineer - Development and DevOps Director",
    location: "Bogota and Monteria, Colombia",
    period: "September 2024 - December 2025",
    responsibilities: [
      "Led software development, DevOps practices, and application architecture for corporate web portals.",
      "Designed and deployed cloud infrastructure on AWS and Vultr using Docker and CapRover.",
      "Supervised server operations to ensure availability, continuity, and reliable application performance.",
      "Delivered the Saferut platform and the SFISAS corporate website.",
    ],
  },
  {
    company: "SISTRA S.A.S.",
    position: "Development Engineer - Frontend & Project Management",
    location: "Barranquilla, Colombia",
    period: "March 2022 - February 2023",
    responsibilities: [
      "Contributed to frontend development for a public lighting management system.",
      "Collaborated on software architecture and coordinated technical deliverables.",
      "Worked with development and IoT support teams to keep project milestones on track.",
    ],
  },
]

const projects = [
  {
    title: "Saferut",
    description:
      "A web platform for tax management and electronic invoicing, with customer and third-party data validation, RUT updates, accounting support, exogenous information, and invoice management.",
    technologies: "Web Architecture, Docker, CapRover, AWS / Vultr",
    period: "2024 - 2025",
  },
  {
    title: "SFISAS Corporate Portal",
    description:
      "Corporate website for an engineering firm specializing in load testing, geotechnical and structural evaluation, construction, instrumentation, and vibration measurement. The company has delivered more than 1,200 projects and holds ISO 9001 and ISO 45001 certifications.",
    technologies: "Web Design, Software Architecture, Implementation",
    period: "2024 - 2025",
    demoLink: "https://sfisas.com",
  },
  {
    title: "Romantic Advent Calendar",
    description:
      "An interactive romantic advent calendar created as a personal web experience. The project includes an engaging daily surprise experience and a custom design for sharing special moments.",
    technologies: "Web Development, Interactive UI, Vercel",
    period: "Personal Project",
    demoLink: "https://calendario-web-melissa.vercel.app/",
    repoLink: "https://github.com/MawroM/calendario-web-romantico",
  },
  {
    title: "React Pokedex",
    description:
      "A responsive Pokedex application developed with React. It provides an interactive interface for browsing Pokemon and exploring their details.",
    technologies: "React, JavaScript, REST API",
    period: "Personal Project",
    repoLink: "https://github.com/MawroM/Pokedex-react",
  },
]

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex min-h-14 items-center justify-between gap-4 px-4">
          <Link href="/" className="max-w-[220px] font-bold leading-tight text-primary sm:max-w-none">
            Mauro Morales
          </Link>
          <nav className="hidden items-center gap-5 text-sm font-medium lg:flex">
            <Link href="#about" className="transition-colors hover:text-primary">About</Link>
            <Link href="#skills" className="transition-colors hover:text-primary">Skills</Link>
            <Link href="#portfolio" className="transition-colors hover:text-primary">Portfolio</Link>
            <Link href="#experience" className="transition-colors hover:text-primary">Experience</Link>
            <Link href="#education" className="transition-colors hover:text-primary">Education</Link>
            <Link href="#contact" className="transition-colors hover:text-primary">Contact</Link>
          </nav>
          <ThemeToggle />
        </div>
      </header>

      <main className="flex-1">
        <section className="w-full py-12 md:py-24 lg:py-32 bg-muted/30">
          <div className="container px-4 md:px-6">
            <div className="grid gap-10 lg:grid-cols-[1fr_400px] lg:gap-12">
              <Reveal direction="left" className="flex flex-col justify-center space-y-6">
                <div className="space-y-4">
                  <p className="font-semibold text-primary">Systems Engineer | Development, DevOps & Full-Stack Director</p>
                  <h1 className="text-4xl font-bold tracking-tight sm:text-5xl xl:text-6xl glow-text text-primary">
                    Mauro Andres Morales Pitalua
                  </h1>
                  <p className="max-w-[700px] text-lg text-muted-foreground">
                    Systems Engineer with experience leading software development, DevOps practices,
                    web architecture, cloud server administration, and IoT solutions.
                  </p>
                </div>
                <div className="flex flex-col gap-3 min-[400px]:flex-row">
                  <Button asChild className="glow-border">
                    <Link href="#portfolio">View portfolio</Link>
                  </Button>
                  <Button variant="outline" asChild className="border-primary/50 hover:bg-primary/10">
                    <Link href="/cv.pdf" target="_blank" rel="noopener noreferrer">
                      <Download className="mr-2 h-4 w-4" />
                      Download CV
                    </Link>
                  </Button>
                </div>
              </Reveal>
              <Reveal direction="zoom" delay={120} className="flex items-center justify-center">
                <div className="rounded-full p-1.5 glow-border">
                  <Image
                    src="/profile.jpeg"
                    alt="Mauro Morales"
                    width={400}
                    height={400}
                    priority
                    className="aspect-square rounded-full object-cover object-top"
                  />
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        <section id="about" className="w-full py-12 md:py-24">
          <div className="container px-4 md:px-6">
            <div className="mx-auto max-w-4xl">
              <Reveal direction="down">
                <h2 className="section-title">Professional Profile</h2>
              </Reveal>
              <Reveal direction="up" delay={100}>
                <p className="text-center text-lg leading-8 text-muted-foreground">
                Systems Engineer with more than three years of professional and academic experience
                developing with React, as well as experience delivering IoT solutions. Skilled in system
                analysis, relational database modeling and normalization, backend and frontend development
                with Python, JavaScript, React, React Native, and Node.js, Docker and CapRover deployments,
                AWS and Vultr infrastructure, Linux administration, and ethical hacking. Focused on
                operational stability, delivery quality, and technical decision-making.
                </p>
              </Reveal>
              <Reveal direction="zoom" delay={180} className="mt-8 flex flex-wrap justify-center gap-3">
                <span className="rounded-full border border-primary/30 px-4 py-2 text-sm">Spanish - Native</span>
                <span className="rounded-full border border-primary/30 px-4 py-2 text-sm">English - B2</span>
                <span className="rounded-full border border-primary/30 px-4 py-2 text-sm">Monteria, Colombia</span>
              </Reveal>
            </div>
          </div>
        </section>

        <section id="skills" className="w-full py-12 md:py-24 bg-muted/30">
          <div className="container px-4 md:px-6">
            <Reveal direction="down"><h2 className="section-title">Technical Skills</h2></Reveal>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {skills.map((group, index) => (
                <Reveal key={group.title} direction="up" delay={index * 90}>
                <Card className="border-primary/20 bg-background/60 h-full">
                  <CardContent className="p-6">
                    <h3 className="mb-4 text-lg font-semibold text-primary">{group.title}</h3>
                    <div className="flex flex-wrap gap-2">
                      {group.items.map((item) => (
                        <span key={item} className="rounded-md bg-primary/10 px-3 py-1.5 text-sm">
                          {item}
                        </span>
                      ))}
                    </div>
                  </CardContent>
                </Card>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="portfolio" className="w-full py-12 md:py-24">
          <div className="container px-4 md:px-6">
            <Reveal direction="down"><h2 className="section-title">Featured Projects</h2></Reveal>
            <div className="grid gap-6 md:grid-cols-2">
              {projects.map((project, index) => (
                <Reveal key={project.title} direction={index % 2 === 0 ? "left" : "right"} delay={index * 80}>
                <Card className="border-primary/20 bg-background/60 hover:glow-border transition-all h-full">
                  <CardContent className="p-6">
                    <div className="mb-3 flex items-start justify-between gap-4">
                      <h3 className="text-xl font-bold text-primary">{project.title}</h3>
                      <span className="shrink-0 text-sm text-muted-foreground">{project.period}</span>
                    </div>
                    <p className="leading-7 text-muted-foreground">{project.description}</p>
                    <p className="mt-4 text-sm font-medium text-primary/80">{project.technologies}</p>
                    {(project.demoLink || project.repoLink) && (
                      <div className="mt-5 flex flex-wrap gap-2">
                        {project.demoLink && (
                          <Button variant="outline" size="sm" className="border-primary/30" asChild>
                            <Link href={project.demoLink} target="_blank" rel="noopener noreferrer">Visit website</Link>
                          </Button>
                        )}
                        {project.repoLink && (
                          <Button variant="outline" size="sm" className="border-primary/30" asChild>
                            <Link href={project.repoLink} target="_blank" rel="noopener noreferrer">View repository</Link>
                          </Button>
                        )}
                      </div>
                    )}
                  </CardContent>
                </Card>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="experience" className="w-full py-12 md:py-24 bg-muted/30">
          <div className="container px-4 md:px-6">
            <Reveal direction="down"><h2 className="section-title">Professional Experience</h2></Reveal>
            <div className="mx-auto grid max-w-5xl gap-6">
              {experience.map((job, index) => (
                <Reveal key={job.company} direction={index % 2 === 0 ? "right" : "left"} delay={index * 100}>
                <Card className="border-primary/20 bg-background/60">
                  <CardContent className="p-6 md:p-8">
                    <div className="flex flex-col justify-between gap-2 md:flex-row">
                      <div>
                        <h3 className="text-xl font-bold text-primary">{job.company}</h3>
                        <p className="font-medium">{job.position}</p>
                        <p className="text-sm text-muted-foreground">{job.location}</p>
                      </div>
                      <p className="text-sm font-medium md:text-right">{job.period}</p>
                    </div>
                    <ul className="mt-5 space-y-2">
                      {job.responsibilities.map((item) => (
                        <li key={item} className="flex items-start text-sm leading-6">
                          <div className="mr-2 mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="education" className="w-full py-12 md:py-24">
          <div className="container px-4 md:px-6">
            <Reveal direction="down"><h2 className="section-title">Education</h2></Reveal>
            <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-2">
              <Reveal direction="left">
              <Card className="border-primary/20 bg-background/60">
                <CardContent className="p-6">
                  <p className="text-sm font-medium text-primary">May 2022</p>
                  <h3 className="mt-2 text-lg font-bold">Systems Engineering</h3>
                  <p className="mt-1 text-muted-foreground">University of Cordoba - Monteria, Colombia</p>
                </CardContent>
              </Card>
              </Reveal>
              <Reveal direction="right" delay={100}>
              <Card className="border-primary/20 bg-background/60">
                <CardContent className="p-6">
                  <p className="text-sm font-medium text-primary">December 2015</p>
                  <h3 className="mt-2 text-lg font-bold">Academic High School Diploma</h3>
                  <p className="mt-1 text-muted-foreground">Comfacor "Jaime Exbrayat" - Monteria, Colombia</p>
                </CardContent>
              </Card>
              </Reveal>
            </div>
          </div>
        </section>

        <section id="contact" className="w-full py-12 md:py-24 bg-muted/30">
          <div className="container px-4 md:px-6">
            <Reveal direction="down"><h2 className="section-title">Contact</h2></Reveal>
            <Reveal direction="zoom" delay={100} className="mx-auto grid max-w-3xl gap-4 md:grid-cols-3">
              <Link href="mailto:moralesmauro06@gmail.com" className="rounded-lg border border-primary/20 p-5 text-center transition-colors hover:border-primary/60 hover:bg-primary/5">
                <Mail className="mx-auto mb-3 h-6 w-6 text-primary" />
                <span className="block font-medium">Email</span>
                <span className="mt-1 block break-all text-sm text-muted-foreground">moralesmauro06@gmail.com</span>
              </Link>
              <Link href="tel:+573045488951" className="rounded-lg border border-primary/20 p-5 text-center transition-colors hover:border-primary/60 hover:bg-primary/5">
                <Phone className="mx-auto mb-3 h-6 w-6 text-primary" />
                <span className="block font-medium">Phone</span>
                <span className="mt-1 block text-sm text-muted-foreground">+57 304 548 8951</span>
              </Link>
              <div className="rounded-lg border border-primary/20 p-5 text-center">
                <MapPin className="mx-auto mb-3 h-6 w-6 text-primary" />
                <span className="block font-medium">Location</span>
                <span className="mt-1 block text-sm text-muted-foreground">Monteria, Colombia</span>
              </div>
            </Reveal>
            <Reveal direction="up" delay={180} className="mt-6 flex justify-center gap-3">
              <Button variant="outline" className="border-primary/50" asChild>
                <Link href="https://github.com/MawroM" target="_blank" rel="noopener noreferrer">
                  <Github className="mr-2 h-4 w-4" /> GitHub
                </Link>
              </Button>
              <Button variant="outline" className="border-primary/50" asChild>
                <Link href="/cv.pdf" target="_blank" rel="noopener noreferrer">
                  <Download className="mr-2 h-4 w-4" /> Download PDF
                </Link>
              </Button>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="w-full border-t border-primary/20 py-6">
        <div className="container px-4">
          <p className="text-center text-sm text-muted-foreground">
            © {new Date().getFullYear()} Mauro Andres Morales Pitalua. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  )
}
