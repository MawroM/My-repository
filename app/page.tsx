import { Github, Linkedin } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ThemeToggle } from "@/components/theme-toggle"

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      {/* Header/Hero Section */}
      <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-14 items-center justify-between">
          <div className="flex items-center space-x-2">
            <Link href="/" className="font-bold glow-text text-primary">
              Mauro Morales - Ingeniero de sistemas / Desarrollador full Stack
            </Link>
          </div>
          <nav className="flex items-center space-x-6 text-sm font-medium">
            <Link href="#sobre-mi" className="transition-colors hover:text-primary">
              Sobre Mí
            </Link>
            <Link href="#habilidades" className="transition-colors hover:text-primary">
              Habilidades
            </Link>
            <Link href="#portafolio" className="transition-colors hover:text-primary">
              Portafolio
            </Link>
            <Link href="#experiencia" className="transition-colors hover:text-primary">
              Experiencia
            </Link>
            <Link href="#formacion" className="transition-colors hover:text-primary">
              Formación
            </Link>
            <Link href="#contacto" className="transition-colors hover:text-primary">
              Contacto
            </Link>
            <ThemeToggle />
          </nav>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="w-full py-12 md:py-24 lg:py-32 bg-muted/30">
          <div className="container px-4 md:px-6">
            <div className="grid gap-6 lg:grid-cols-[1fr_400px] lg:gap-12 xl:grid-cols-[1fr_600px]">
              <div className="flex flex-col justify-center space-y-4">
                <div className="space-y-2">
                  <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none glow-text text-primary">
                    Mauro Morales
                  </h1>
                  <p className="text-xl text-muted-foreground">Desarrollador Profesional</p>
                  <p className="max-w-[600px] text-muted-foreground">
                    Desarrollador apasionado por crear soluciones innovadoras. Experto en tecnologías web modernas,
                    siempre aprendiendo y listo para afrontar nuevos retos.
                  </p>
                </div>
                <div className="flex flex-col gap-2 min-[400px]:flex-row">
                  <Button asChild className="glow-border">
                    <Link href="#portafolio">Ver mi portafolio</Link>
                  </Button>
                  <Button variant="outline" asChild className="border-primary/50 hover:bg-primary/10">
                    <Link href="/cv.pdf" target="_blank">
                      Descargar CV
                    </Link>
                  </Button>
                </div>
              </div>
              <div className="flex items-center justify-center">
                <div className="rounded-full p-1 glow-border">
                  <Image
                    src="/placeholder.svg?height=400&width=400"
                    alt="Mauro Morales"
                    width={400}
                    height={400}
                    className="rounded-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Sobre Mí Section */}
        <section id="sobre-mi" className="w-full py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6">
            <div className="grid gap-10 lg:grid-cols-2">
              <div>
                <h2 className="section-title text-left mb-6">Sobre Mí</h2>
                <p className="text-muted-foreground mb-4">
                  Soy un desarrollador con experiencia en múltiples tecnologías y un fuerte compromiso con la calidad y
                  la innovación.
                </p>
                <ul className="space-y-2">
                  <li className="flex items-start">
                    <div className="mr-2 mt-1 h-2 w-2 rounded-full bg-primary"></div>
                    <span>Apasionado por la programación y la resolución de problemas</span>
                  </li>
                  <li className="flex items-start">
                    <div className="mr-2 mt-1 h-2 w-2 rounded-full bg-primary"></div>
                    <span>Siempre aprendiendo nuevas herramientas y técnicas</span>
                  </li>
                  <li className="flex items-start">
                    <div className="mr-2 mt-1 h-2 w-2 rounded-full bg-primary"></div>
                    <span>Colaborador activo en proyectos open source y comunidades tech</span>
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-4 text-primary">Conecta conmigo</h3>
                <div className="flex gap-4">
                  <Button variant="outline" size="lg" className="w-full border-primary/50 hover:bg-primary/10" asChild>
                    <Link href="https://linkedin.com/in/username" target="_blank" rel="noopener noreferrer">
                      <Linkedin className="mr-2 h-5 w-5" />
                      LinkedIn
                    </Link>
                  </Button>
                  <Button variant="outline" size="lg" className="w-full border-primary/50 hover:bg-primary/10" asChild>
                    <Link href="https://github.com/username" target="_blank" rel="noopener noreferrer">
                      <Github className="mr-2 h-5 w-5" />
                      GitHub
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Habilidades Section */}
        <section id="habilidades" className="w-full py-12 md:py-24 lg:py-32 bg-muted/30">
          <div className="container px-4 md:px-6">
            <h2 className="section-title">Habilidades</h2>
            <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
              <div className="space-y-4">
                <h3 className="text-xl font-semibold text-primary">Lenguajes de programación</h3>
                <div className="space-y-3">
                  <SkillBar name="JavaScript" level={5} />
                  <SkillBar name="Python" level={4} />
                  <SkillBar name="TypeScript" level={4} />
                </div>
              </div>
              <div className="space-y-4">
                <h3 className="text-xl font-semibold text-primary">Frameworks y Librerías</h3>
                <div className="space-y-3">
                  <SkillBar name="React" level={5} />
                  <SkillBar name="Node.js" level={4} />
                  <SkillBar name="Angular" level={3} />
                </div>
              </div>
              <div className="space-y-4">
                <h3 className="text-xl font-semibold text-primary">Bases de datos</h3>
                <div className="space-y-3">
                  <SkillBar name="SQL" level={4} />
                  <SkillBar name="MongoDB" level={3} />
                </div>
              </div>
              <div className="space-y-4">
                <h3 className="text-xl font-semibold text-primary">Herramientas</h3>
                <div className="space-y-3">
                  <SkillBar name="Git" level={5} />
                  <SkillBar name="Docker" level={4} />
                  <SkillBar name="AWS" level={3} />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Portafolio Section */}
        <section id="portafolio" className="w-full py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6">
            <h2 className="section-title">Portafolio</h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              <ProjectCard
                title="Proyecto Web E-commerce"
                description="Tienda online moderna con carrito de compras y pasarela de pago."
                technologies="React, Node.js, MongoDB"
                repoLink="https://github.com/username/ecommerce"
                demoLink=""
              />
              <ProjectCard
                title="App móvil de recetas"
                description="Aplicación para compartir y guardar recetas saludables."
                technologies="React Native, Firebase"
                repoLink="https://github.com/username/recetas-app"
                demoLink=""
              />
              <ProjectCard
                title="Dashboard analítico"
                description="Visualización de datos en tiempo real para seguimiento de KPIs."
                technologies="Python, Dash, SQL"
                repoLink="https://github.com/username/dashboard"
                demoLink=""
              />
              <ProjectCard
                title="Blog personal"
                description="Plataforma para publicar artículos técnicos y tutoriales."
                technologies="Gatsby, GraphQL"
                repoLink=""
                demoLink="https://blog.example.com"
              />
            </div>
          </div>
        </section>

        {/* Experiencia Profesional Section */}
        <section id="experiencia" className="w-full py-12 md:py-24 lg:py-32 bg-muted/30">
          <div className="container px-4 md:px-6">
            <h2 className="section-title">Experiencia Profesional</h2>
            <div className="grid gap-8 md:grid-cols-3">
              <ExperienceCard
                company="Empresa XYZ"
                position="Desarrollador Frontend"
                period="2021 - Presente"
                responsibilities={[
                  "Creación de interfaces responsivas con React",
                  "Optimización del rendimiento web en +30%",
                  "Colaboración en equipo Agile",
                ]}
              />
              <ExperienceCard
                company="Empresa ABC"
                position="Ingeniero de Software"
                period="2018 - 2021"
                responsibilities={[
                  "Diseño e implementación de APIs REST",
                  "Integración con bases de datos SQL y NoSQL",
                  "Mentoría a nuevos desarrolladores",
                ]}
              />
              <ExperienceCard
                company="Startup 123"
                position="Practicante de Desarrollo"
                period="2017 - 2018"
                responsibilities={[
                  "Desarrollo de funcionalidades básicas",
                  "Pruebas y debugging",
                  "Participación en reuniones de planificación",
                ]}
              />
            </div>
          </div>
        </section>

        {/* Formación Académica Section */}
        <section id="formacion" className="w-full py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6">
            <h2 className="section-title">Formación Académica</h2>
            <div className="grid gap-6 md:grid-cols-3">
              <EducationCard
                title="Universidad Nacional"
                degree="Ingeniería en Sistemas Computacionales"
                period="2014-2018"
                certificateLink=""
              />
              <EducationCard
                title="Curso de React Avanzado"
                degree="Plataforma Online XYZ"
                period="2020"
                certificateLink=""
              />
              <EducationCard
                title="Certificación AWS Developer"
                degree="Amazon Web Services"
                period="2022"
                certificateLink="#"
                showCertificate={true}
              />
            </div>
          </div>
        </section>

        {/* Contacto Section */}
        <section id="contacto" className="w-full py-12 md:py-24 lg:py-32 bg-muted/30">
          <div className="container px-4 md:px-6">
            <h2 className="section-title">Contacto</h2>
            <div className="mx-auto max-w-lg">
              <form className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label
                      htmlFor="name"
                      className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                    >
                      Nombre
                    </label>
                    <input
                      id="name"
                      className="flex h-10 w-full rounded-md border border-primary/30 bg-background/80 px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                      placeholder="Tu nombre"
                    />
                  </div>
                  <div className="space-y-2">
                    <label
                      htmlFor="email"
                      className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                    >
                      Email
                    </label>
                    <input
                      id="email"
                      type="email"
                      className="flex h-10 w-full rounded-md border border-primary/30 bg-background/80 px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                      placeholder="tu@email.com"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label
                    htmlFor="subject"
                    className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                  >
                    Asunto
                  </label>
                  <input
                    id="subject"
                    className="flex h-10 w-full rounded-md border border-primary/30 bg-background/80 px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                    placeholder="Asunto del mensaje"
                  />
                </div>
                <div className="space-y-2">
                  <label
                    htmlFor="message"
                    className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                  >
                    Mensaje
                  </label>
                  <textarea
                    id="message"
                    className="flex min-h-[120px] w-full rounded-md border border-primary/30 bg-background/80 px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                    placeholder="Tu mensaje"
                  />
                </div>
                <Button type="submit" className="w-full glow-border">
                  Enviar mensaje
                </Button>
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="w-full border-t border-primary/20 py-6 md:py-0">
        <div className="container flex flex-col items-center justify-between gap-4 md:h-24 md:flex-row">
          <p className="text-center text-sm leading-loose text-muted-foreground md:text-left">
            © {new Date().getFullYear()} Mauro Morales. Todos los derechos reservados.
          </p>
        </div>
      </footer>
    </div>
  )
}

// Componente para mostrar barras de habilidades
function SkillBar({ name, level }: { name: string; level: number }) {
  return (
    <div className="space-y-1">
      <div className="flex justify-between">
        <span>{name}</span>
        <span className="flex">
          {Array.from({ length: 5 }).map((_, i) => (
            <span key={i} className={i < level ? "skill-dot" : "skill-dot-empty"} />
          ))}
        </span>
      </div>
    </div>
  )
}

// Componente para tarjetas de proyectos
function ProjectCard({
  title,
  description,
  technologies,
  repoLink,
  demoLink,
}: {
  title: string
  description: string
  technologies: string
  repoLink?: string
  demoLink?: string
}) {
  return (
    <Card className="overflow-hidden border-primary/20 bg-background/60 hover:glow-border transition-all duration-300">
      <div className="aspect-video w-full overflow-hidden bg-muted/50">
        <Image
          src="/placeholder.svg?height=200&width=300"
          alt={title}
          width={300}
          height={200}
          className="h-full w-full object-cover"
        />
      </div>
      <CardContent className="p-4">
        <h3 className="text-lg font-bold text-primary">{title}</h3>
        <p className="text-sm text-muted-foreground mt-1">{description}</p>
        <p className="text-xs mt-2 font-medium text-primary/80">{technologies}</p>
        <div className="mt-4 flex gap-2">
          {repoLink && (
            <Button variant="outline" size="sm" asChild className="flex-1 border-primary/30 hover:bg-primary/10">
              <Link href={repoLink} target="_blank">
                Repositorio
              </Link>
            </Button>
          )}
          {demoLink && (
            <Button variant="outline" size="sm" asChild className="flex-1 border-primary/30 hover:bg-primary/10">
              <Link href={demoLink} target="_blank">
                Demo
              </Link>
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  )
}

// Componente para tarjetas de experiencia
function ExperienceCard({
  company,
  position,
  period,
  responsibilities,
}: {
  company: string
  position: string
  period: string
  responsibilities: string[]
}) {
  return (
    <Card className="border-primary/20 bg-background/60 hover:glow-border transition-all duration-300">
      <CardContent className="p-6">
        <h3 className="text-xl font-bold text-primary">{company}</h3>
        <p className="text-sm font-medium mt-1">
          {position} ({period})
        </p>
        <ul className="mt-4 space-y-2">
          {responsibilities.map((item, index) => (
            <li key={index} className="flex items-start">
              <div className="mr-2 mt-1 h-1.5 w-1.5 rounded-full bg-primary"></div>
              <span className="text-sm">{item}</span>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  )
}

// Componente para tarjetas de educación
function EducationCard({
  title,
  degree,
  period,
  certificateLink,
  showCertificate = false,
}: {
  title: string
  degree: string
  period: string
  certificateLink?: string
  showCertificate?: boolean
}) {
  return (
    <Card className="border-primary/20 bg-background/60 hover:glow-border transition-all duration-300">
      <CardContent className="p-6">
        <h3 className="text-xl font-bold text-primary">{title}</h3>
        <p className="text-sm text-muted-foreground mt-1">{degree}</p>
        <p className="text-sm font-medium mt-2">{period}</p>
        {showCertificate && certificateLink && (
          <div className="mt-4">
            <Button variant="outline" size="sm" asChild className="border-primary/30 hover:bg-primary/10">
              <Link href={certificateLink} target="_blank">
                Ver Certificado
              </Link>
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
