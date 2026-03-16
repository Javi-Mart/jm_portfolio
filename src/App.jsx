import {
  Suspense,
  lazy,
  useEffect,
  useEffectEvent,
  useRef,
  useState,
} from 'react'
import './App.css'

const SceneCanvas = lazy(() =>
  import('./components/SceneCanvas').then((module) => ({
    default: module.SceneCanvas,
  })),
)

const featuredProjects = [
  {
    title: 'Lanzamiento Inmersivo',
    category: 'Brand World / Motion / 3D',
    description:
      'Sistema visual para lanzamiento digital con dirección de arte atmosférica, microinteracciones y piezas modulares pensadas para web, social y evento.',
    outcome: 'Experiencia pensada para elevar percepción de marca y retención.',
    deliverables: ['Art direction', 'Landing interactiva', 'Piezas motion'],
  },
  {
    title: 'Showcase de Producto',
    category: 'Technical Art / Realtime',
    description:
      'Experiencia web con iluminación cinematográfica, materiales reactivos y narrativa de scroll para presentar producto de forma premium y demostrable.',
    outcome: 'Pensado para demos, pitch comercial y presentación de features.',
    deliverables: ['Realtime 3D', 'Scroll story', 'UI premium'],
  },
  {
    title: 'Identidad Generativa',
    category: 'Visual Identity / Generative',
    description:
      'Lenguaje gráfico adaptable basado en formas paramétricas, composición editorial y animación que responde al contexto de marca.',
    outcome: 'Sistema flexible para campañas, redes y touchpoints digitales.',
    deliverables: ['Sistema visual', 'Motion language', 'Toolkit digital'],
  },
]

const capabilities = [
  'Dirección de arte para experiencias digitales',
  'Motion systems y animación orientada a narrativa',
  'Modelado y look-dev para elementos 3D en web',
  'Diseño UI expresivo con sensibilidad editorial',
]

const highlights = [
  {
    value: '3D',
    label: 'Escenas reactivas que acompañan el relato sin distraer del contenido',
  },
  {
    value: 'UI',
    label: 'Interfaces con ritmo editorial, jerarquía y detalle visual intencional',
  },
  {
    value: 'Brand',
    label: 'Narrativas visuales que conectan personalidad, producto y percepción',
  },
]

const process = [
  {
    step: '01',
    title: 'Concepto visual',
    text: 'Traduzco posicionamiento, tono y personalidad en un lenguaje visual con carácter propio.',
  },
  {
    step: '02',
    title: 'Prototipo interactivo',
    text: 'Conecto layout, ritmo, scroll y profundidad para validar la experiencia antes del refinamiento.',
  },
  {
    step: '03',
    title: 'Pulido técnico',
    text: 'Ajusto materiales, performance y responsive para que la pieza se sienta premium en desktop y mobile.',
  },
]

const proofPoints = [
  'Portafolios y presentaciones con una dirección de arte más memorable que una landing estándar.',
  'Experiencias pensadas para destacar fortalezas visuales, criterio creativo y dominio técnico al mismo tiempo.',
  'Sistemas modulares que luego pueden crecer a casos de estudio, reels, servicios o presentación comercial.',
]

const timeline = [
  {
    range: 'Semana 1',
    title: 'Narrativa y referencias',
    text: 'Definimos tono, personalidad visual, referentes y qué historia debe sentir quien visita el sitio.',
  },
  {
    range: 'Semana 2',
    title: 'Dirección de arte + layout',
    text: 'Construimos composición, tipografía, bloques de contenido y jerarquías clave del recorrido.',
  },
  {
    range: 'Semana 3',
    title: 'Interacción + implementación',
    text: 'Sumamos profundidad, motion, pulido responsive y detalles técnicos para cerrar la experiencia.',
  },
]

const contactLinks = [
  { label: 'Email', value: 'hola@tuportafolio.com', href: 'mailto:hola@tuportafolio.com' },
  { label: 'Instagram', value: '@tuusuario', href: 'https://instagram.com/' },
  { label: 'Behance', value: 'behance.net/tuusuario', href: 'https://www.behance.net/' },
]

function App() {
  const appRef = useRef(null)
  const rafRef = useRef(0)
  const [scrollProgress, setScrollProgress] = useState(0)
  const [pointer, setPointer] = useState({ x: 0, y: 0 })

  const syncScroll = useEffectEvent(() => {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight
    const nextProgress = scrollable > 0 ? window.scrollY / scrollable : 0
    setScrollProgress(nextProgress)
  })

  const syncPointer = useEffectEvent((event) => {
    const nextPointer = {
      x: event.clientX / window.innerWidth - 0.5,
      y: event.clientY / window.innerHeight - 0.5,
    }

    setPointer(nextPointer)

    if (appRef.current) {
      appRef.current.style.setProperty('--pointer-x', `${nextPointer.x}`)
      appRef.current.style.setProperty('--pointer-y', `${nextPointer.y}`)
    }
  })

  useEffect(() => {
    const scheduleScroll = () => {
      cancelAnimationFrame(rafRef.current)
      rafRef.current = requestAnimationFrame(syncScroll)
    }

    scheduleScroll()
    window.addEventListener('scroll', scheduleScroll, { passive: true })
    window.addEventListener('resize', scheduleScroll)

    return () => {
      cancelAnimationFrame(rafRef.current)
      window.removeEventListener('scroll', scheduleScroll)
      window.removeEventListener('resize', scheduleScroll)
    }
  }, [])

  useEffect(() => {
    window.addEventListener('pointermove', syncPointer)

    return () => {
      window.removeEventListener('pointermove', syncPointer)
    }
  }, [])

  useEffect(() => {
    const elements = Array.from(document.querySelectorAll('[data-reveal]'))

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
          }
        })
      },
      { threshold: 0.2, rootMargin: '0px 0px -10% 0px' },
    )

    elements.forEach((element) => observer.observe(element))

    return () => observer.disconnect()
  }, [])

  return (
    <div
      className="app-shell"
      ref={appRef}
      style={{
        '--scroll-progress': scrollProgress.toFixed(4),
      }}
    >
      <div className="ambient ambient-a" />
      <div className="ambient ambient-b" />
      <div className="noise-layer" />

      <header className="topbar">
        <span className="brand">JV / Visual Portfolio</span>
        <nav>
          <a href="#trabajo">Proyectos</a>
          <a href="#perfil">Perfil</a>
          <a href="#contacto">Contacto</a>
        </nav>
      </header>

      <main>
        <section className="hero-section">
          <div className="hero-copy" data-reveal>
            <p className="eyebrow">Diseñador Gráfico + Artista Técnico</p>
            <h1>
              Portafolios con presencia visual, atmósfera y una ejecución que se
              siente viva.
            </h1>
            <p className="hero-text">
              Diseño experiencias web donde branding, motion, UI y 3D trabajan
              juntos para que tu perfil profesional no solo se vea bien, sino
              que se recuerde.
            </p>
            <div className="hero-actions">
              <a href="#trabajo" className="button button-primary">
                Ver trabajos
              </a>
              <a href="#contacto" className="button button-secondary">
                Hablemos
              </a>
            </div>
          </div>

          <div className="hero-visual" data-reveal>
            <div className="scene-frame">
              <Suspense fallback={<div className="scene-fallback" />}>
                <SceneCanvas
                  scrollProgress={scrollProgress}
                  pointer={pointer}
                />
              </Suspense>
            </div>
            <div className="hero-metrics">
              <article>
                <span>Enfoque</span>
                <strong>Dirección de arte interactiva</strong>
              </article>
              <article>
                <span>Especialidad</span>
                <strong>Visual systems + motion</strong>
              </article>
              <article>
                <span>Resultado</span>
                <strong>Presencia premium y memorable</strong>
              </article>
            </div>
          </div>
        </section>

        <section className="statement-band" data-reveal>
          <p>
            Busco el punto donde branding, motion, materialidad y código se
            convierten en una sola experiencia visual.
          </p>
        </section>

        <section className="highlights-section">
          <div className="highlights-grid">
            {highlights.map((item) => (
              <article className="highlight-card" data-reveal key={item.value}>
                <span>{item.value}</span>
                <p>{item.label}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section-grid" id="trabajo">
          <div className="section-heading" data-reveal>
            <p className="eyebrow">Trabajos seleccionados</p>
            <h2>
              Conceptos pensados para mezclar sistema visual, atmósfera y
              ejecución.
            </h2>
          </div>

          <div className="projects-grid">
            {featuredProjects.map((project, index) => (
              <article
                className="project-card"
                data-reveal
                key={project.title}
                style={{ '--card-index': index }}
              >
                <span className="project-index">0{index + 1}</span>
                <p className="project-category">{project.category}</p>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <p className="project-outcome">{project.outcome}</p>
                <div className="project-tags">
                  {project.deliverables.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="profile-layout" id="perfil">
          <div className="profile-panel profile-copy" data-reveal>
            <p className="eyebrow">Perfil</p>
            <h2>
              Pensado para vender una sensibilidad visual fuerte y una ejecución
              técnica cuidada.
            </h2>
            <p>
              Este sitio puede funcionar como una pieza de presentación para
              estudios, clientes o reclutadores: una narrativa compacta, clara y
              con personalidad desde el primer scroll.
            </p>
            <div className="profile-proof">
              {proofPoints.map((item) => (
                <p key={item}>{item}</p>
              ))}
            </div>
          </div>

          <div className="profile-panel capabilities-panel" data-reveal>
            <p className="panel-label">Capacidades</p>
            <ul>
              {capabilities.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="timeline-section">
          <div className="section-heading narrow" data-reveal>
            <p className="eyebrow">Cómo se construye</p>
            <h2>Una ruta clara para pasar de idea a pieza terminada.</h2>
          </div>

          <div className="timeline-grid">
            {timeline.map((item) => (
              <article className="timeline-card" data-reveal key={item.range}>
                <span>{item.range}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="process-section">
          <div className="section-heading narrow" data-reveal>
            <p className="eyebrow">Proceso</p>
            <h2>Una mezcla de mirada artística, estructura y precisión.</h2>
          </div>

          <div className="process-grid">
            {process.map((item) => (
              <article className="process-card" data-reveal key={item.step}>
                <span>{item.step}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="contact-section" id="contacto" data-reveal>
          <p className="eyebrow">Contacto</p>
          <h2>Listo para convertir tu portafolio en una experiencia memorable.</h2>
          <p>
            La base ya está lista para cambiar estos datos por tus canales reales
            y cerrar el sitio con una llamada a la acción más profesional.
          </p>
          <div className="contact-links">
            {contactLinks.map((item) => (
              <a key={item.label} href={item.href}>
                <span>{item.label}</span>
                <strong>{item.value}</strong>
              </a>
            ))}
          </div>
          <a className="button button-primary" href="mailto:hola@tuportafolio.com">
            Escribir por email
          </a>
        </section>
      </main>
    </div>
  )
}

export default App
