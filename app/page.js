'use client'
import { useEffect, useRef, useState } from 'react'

/* ═══════════════════════════════════════════════════════════════
   ILLYAS.V  —  Full Stack Web Developer Portfolio
   igloo.inc inspired: arctic void · iridescent crystal shards ·
   GSAP scroll · shader-driven aurora halos · particle morphing
═══════════════════════════════════════════════════════════════ */

const SERVICES = [
  {
    name: 'Full Stack Development',
    desc: 'End-to-end web systems — from REST APIs and databases to pixel-perfect frontends. Scalable, fast, and built to last.',
    tags: ['Next.js', 'Node.js', 'MongoDB', 'REST APIs'],
    icon: (
      <svg viewBox="0 0 36 36"><rect x="3" y="3" width="30" height="20" rx="1"/><path d="M3 23h30M12 30h12M15 26v4"/></svg>
    ),
  },
  {
    name: 'eCommerce & CMS',
    desc: 'Shopify, WooCommerce, and headless CMS stores engineered for conversion. Inventory, payments, and automation handled.',
    tags: ['Shopify', 'WordPress', 'WooCommerce', 'Strapi'],
    icon: (
      <svg viewBox="0 0 36 36"><rect x="4" y="8" width="28" height="22" rx="1"/><path d="M12 8V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v3M14 18h8M14 23h5"/></svg>
    ),
  },
  {
    name: 'Business Automation',
    desc: 'n8n workflows, WhatsApp API bots, and CRM integrations that eliminate manual work and compound your output.',
    tags: ['n8n', 'WhatsApp API', 'Webhooks', 'Zapier'],
    icon: (
      <svg viewBox="0 0 36 36"><circle cx="8" cy="18" r="4"/><circle cx="28" cy="8" r="4"/><circle cx="28" cy="28" r="4"/><path d="M12 18h6l4-8M12 18h6l4 8"/></svg>
    ),
  },
  {
    name: 'UI/UX & Branding',
    desc: 'Interfaces that make users stop scrolling. Design systems, identities, and experiences with obsessive attention to detail.',
    tags: ['Figma', 'Motion Design', 'Brand Systems', 'Framer'],
    icon: (
      <svg viewBox="0 0 36 36"><rect x="3" y="3" width="13" height="13" rx="1"/><rect x="20" y="3" width="13" height="13" rx="1"/><rect x="3" y="20" width="13" height="13" rx="1"/><circle cx="26.5" cy="26.5" r="6.5"/></svg>
    ),
  },
  {
    name: 'Performance & SEO',
    desc: 'Core Web Vitals mastery, technical SEO audits, and page-speed optimisation that ranks and retains.',
    tags: ['Core Web Vitals', 'Technical SEO', 'Analytics', 'Schema'],
    icon: (
      <svg viewBox="0 0 36 36"><path d="M4 28 L10 20 L16 22 L22 12 L28 16 L34 6"/><circle cx="34" cy="6" r="2"/></svg>
    ),
  },
  {
    name: 'SaaS & Web Apps',
    desc: 'Complex dashboards, auth systems, real-time features, and SaaS infrastructure — from MVP to scale.',
    tags: ['Next.js', 'Supabase', 'PostgreSQL', 'tRPC'],
    icon: (
      <svg viewBox="0 0 36 36"><path d="M18 4 L32 12 L32 24 L18 32 L4 24 L4 12 Z"/><circle cx="18" cy="18" r="5"/></svg>
    ),
  },
]

const PROJECTS = [
  { title: 'NovaMart', type: 'eCommerce Platform', stack: ['Next.js', 'Shopify', 'n8n', 'Tailwind'], year: '2024' },
  { title: 'FlowCRM', type: 'SaaS Dashboard', stack: ['Next.js', 'Node.js', 'PostgreSQL', 'Stripe'], year: '2024' },
  { title: 'Habitos.io', type: 'Healthcare App', stack: ['React', 'Node.js', 'MongoDB', 'WhatsApp API'], year: '2023' },
  { title: 'RealEstatePro', type: 'Lead Gen + CRM Automation', stack: ['WordPress', 'n8n', 'CRM', 'SEO'], year: '2023' },
  { title: 'CodeAcademy LMS', type: 'Learning Management System', stack: ['Next.js', 'Supabase', 'Stripe', 'Auth.js'], year: '2024' },
]

const STACK = [
  {
    cat: 'Frontend',
    items: [
      { name: 'Next.js', lvl: 5 }, { name: 'React', lvl: 5 },
      { name: 'Tailwind CSS', lvl: 5 }, { name: 'Three.js', lvl: 4 },
      { name: 'GSAP', lvl: 4 },
    ],
  },
  {
    cat: 'Backend',
    items: [
      { name: 'Node.js', lvl: 5 }, { name: 'REST APIs', lvl: 5 },
      { name: 'MongoDB', lvl: 4 }, { name: 'PostgreSQL', lvl: 4 },
      { name: 'GraphQL', lvl: 3 },
    ],
  },
  {
    cat: 'Platform',
    items: [
      { name: 'WordPress', lvl: 5 }, { name: 'Shopify', lvl: 5 },
      { name: 'Strapi', lvl: 4 }, { name: 'Supabase', lvl: 4 },
      { name: 'Firebase', lvl: 3 },
    ],
  },
  {
    cat: 'Automation',
    items: [
      { name: 'n8n', lvl: 5 }, { name: 'WhatsApp API', lvl: 5 },
      { name: 'Webhooks', lvl: 5 }, { name: 'Zapier', lvl: 3 },
      { name: 'Make', lvl: 3 },
    ],
  },
]

export default function Page() {
  const bgCanvasRef = useRef(null)
  const heroCanvasRef = useRef(null)
  const particleCanvasRef = useRef(null)
  const cursorRef = useRef(null)
  const cursorRingRef = useRef(null)
  const loaderRef = useRef(null)
  const loaderBarRef = useRef(null)
  const loaderPctRef = useRef(null)

  const [menuOpen, setMenuOpen] = useState(false)
  const [navStuck, setNavStuck] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', project: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  /* ── Cursor ── */
  useEffect(() => {
    const cursor = cursorRef.current
    const ring = cursorRingRef.current
    if (!cursor || !ring) return
    let mx = 0, my = 0, rx = 0, ry = 0, raf
    const move = (e) => { mx = e.clientX; my = e.clientY }
    const tick = () => {
      cursor.style.left = mx + 'px'
      cursor.style.top = my + 'px'
      rx += (mx - rx) * 0.1
      ry += (my - ry) * 0.1
      ring.style.left = rx + 'px'
      ring.style.top = ry + 'px'
      raf = requestAnimationFrame(tick)
    }
    window.addEventListener('mousemove', move)
    raf = requestAnimationFrame(tick)

    const addHover = () => ring.classList.add('hovered')
    const rmHover = () => ring.classList.remove('hovered')
    document.querySelectorAll('a,button').forEach(el => {
      el.addEventListener('mouseenter', addHover)
      el.addEventListener('mouseleave', rmHover)
    })
    return () => {
      window.removeEventListener('mousemove', move)
      cancelAnimationFrame(raf)
    }
  }, [])

  /* ── Nav scroll ── */
  useEffect(() => {
    const fn = () => setNavStuck(window.scrollY > 80)
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])

  /* ── Loader ── */
  useEffect(() => {
    const loader = loaderRef.current
    const bar = loaderBarRef.current
    const pct = loaderPctRef.current
    if (!loader || !bar || !pct) return
    let p = 0
    const iv = setInterval(() => {
      p += Math.random() * 18
      if (p >= 100) {
        p = 100
        bar.style.width = '100%'
        pct.textContent = '100%'
        clearInterval(iv)
        setTimeout(() => { loader.classList.add('hidden') }, 400)
      } else {
        bar.style.width = p + '%'
        pct.textContent = Math.floor(p) + '%'
      }
    }, 80)
  }, [])

  /* ── Scroll reveal ── */
  useEffect(() => {
    const els = document.querySelectorAll('.sr')
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); obs.unobserve(e.target) } })
    }, { threshold: 0.1 })
    els.forEach(el => obs.observe(el))
    return () => obs.disconnect()
  }, [])

  /* ═══════════════════════════════════════════════════════
     THREE.JS — HERO: Crystal Shard Cluster
     igloo.inc-style: ice fractal in void, iridescent edges
  ═══════════════════════════════════════════════════════ */
  useEffect(() => {
    const canvas = heroCanvasRef.current
    if (!canvas) return
    let raf, renderer, scene, cam, group, particles, cleanup

    ;(async () => {
      const THREE = await import('three')

      renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true })
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
      renderer.setSize(window.innerWidth, window.innerHeight)
      renderer.outputColorSpace = THREE.SRGBColorSpace
      renderer.toneMapping = THREE.ACESFilmicToneMapping
      renderer.toneMappingExposure = 1.2

      scene = new THREE.Scene()
      cam = new THREE.PerspectiveCamera(55, window.innerWidth / window.innerHeight, 0.1, 200)
      cam.position.set(0, 0, 9)

      /* ── Lighting ── */
      scene.add(new THREE.AmbientLight(0x4bc8f0, 0.15))
      const pl1 = new THREE.PointLight(0x4df0c0, 6, 30); pl1.position.set(5, 5, 5); scene.add(pl1)
      const pl2 = new THREE.PointLight(0x7b5cf5, 4, 25); pl2.position.set(-5, -3, 3); scene.add(pl2)
      const pl3 = new THREE.PointLight(0xf05a7e, 2, 15); pl3.position.set(0, -5, -2); scene.add(pl3)
      const pl4 = new THREE.PointLight(0xffffff, 1, 10); pl4.position.set(0, 0, 8); scene.add(pl4)

      group = new THREE.Group()
      scene.add(group)

      /* ── Crystal shard material — iridescent/frosted glass look ── */
      const shardMat = (colorHex, emHex) => new THREE.MeshStandardMaterial({
        color: colorHex,
        emissive: emHex,
        emissiveIntensity: 0.15,
        metalness: 0.0,
        roughness: 0.0,
        transparent: true,
        opacity: 0.55,
        side: THREE.DoubleSide,
        depthWrite: false,
      })

      /* ── Build crystal shards — elongated geometries at random angles ── */
      const shardDefs = [
        // [x, y, z, rx, ry, rz, scaleX, scaleY, scaleZ, colorHex, emHex]
        [0, 0, 0, 0.3, 0.2, 0.1, 0.9, 2.8, 0.9, 0x2a4a6a, 0x4bc8f0],
        [1.2, 0.8, -0.5, 0.8, -0.3, 0.6, 0.6, 2.2, 0.7, 0x1a2a4a, 0x7b5cf5],
        [-1.0, 0.5, 0.3, -0.5, 0.7, -0.4, 0.5, 1.9, 0.6, 0x2a3a5a, 0x4df0c0],
        [0.4, -1.2, 0.8, 1.2, 0.2, 0.8, 0.7, 2.1, 0.6, 0x1a3a5a, 0x4bc8f0],
        [-0.8, -0.8, -0.4, -0.9, -0.5, 0.3, 0.55, 1.7, 0.5, 0x2a1a4a, 0xf05a7e],
        [1.8, -0.3, 0.2, 0.4, 1.0, -0.2, 0.45, 1.4, 0.45, 0x0a2a4a, 0x4df0c0],
        [-1.6, 0.2, -0.6, -0.6, -0.8, 0.9, 0.4, 1.6, 0.4, 0x1a0a3a, 0x7b5cf5],
        [0.0, 1.8, 0.4, 0.1, 0.5, 0.3, 0.5, 1.5, 0.5, 0x2a4a3a, 0x4df0c0],
        [2.2, 0.8, -0.8, 0.7, -1.2, 0.5, 0.35, 1.3, 0.35, 0x1a2a5a, 0x4bc8f0],
        [-2.0, -0.5, 0.5, -1.1, 0.4, -0.7, 0.4, 1.4, 0.4, 0x0a1a3a, 0x7b5cf5],
      ]

      shardDefs.forEach(([x, y, z, rx, ry, rz, sx, sy, sz, col, em]) => {
        // Use OctahedronGeometry and scale it to form a crystal shard
        const geo = new THREE.OctahedronGeometry(1, 0)
        const mat = shardMat(col, em)
        const mesh = new THREE.Mesh(geo, mat)
        mesh.position.set(x, y, z)
        mesh.rotation.set(rx, ry, rz)
        mesh.scale.set(sx, sy, sz)
        group.add(mesh)

        // Edge wireframe for iridescent crystal look
        const edgeMat = new THREE.MeshBasicMaterial({
          color: em,
          transparent: true,
          opacity: 0.5,
          wireframe: true,
        })
        const edgeMesh = new THREE.Mesh(geo, edgeMat)
        edgeMesh.position.copy(mesh.position)
        edgeMesh.rotation.copy(mesh.rotation)
        edgeMesh.scale.copy(mesh.scale)
        group.add(edgeMesh)
      })

      /* ── Orbiting rings (igloo.inc style) ── */
      const ringColors = [0x4bc8f0, 0x7b5cf5, 0x4df0c0]
      ringColors.forEach((col, i) => {
        const rg = new THREE.TorusGeometry(2.5 + i * 0.7, 0.008, 8, 120)
        const rm = new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.12 - i * 0.025 })
        const ring = new THREE.Mesh(rg, rm)
        ring.rotation.x = Math.PI / (2.2 + i * 0.4)
        ring.rotation.y = i * 0.6
        ring.userData.rotSpeed = 0.003 + i * 0.002
        ring.userData.axis = i
        group.add(ring)
      })

      /* ── Particle cloud ── */
      const N = 2000
      const pGeo = new THREE.BufferGeometry()
      const pos = new Float32Array(N * 3)
      const cols = new Float32Array(N * 3)
      const auroraColors = [
        [0.30, 0.78, 0.94],
        [0.48, 0.94, 0.75],
        [0.48, 0.36, 0.96],
        [0.94, 0.35, 0.49],
      ]
      for (let i = 0; i < N; i++) {
        const r = 3.5 + Math.random() * 7
        const theta = Math.random() * Math.PI * 2
        const phi = Math.acos(2 * Math.random() - 1)
        pos[i*3]   = r * Math.sin(phi) * Math.cos(theta)
        pos[i*3+1] = r * Math.sin(phi) * Math.sin(theta)
        pos[i*3+2] = r * Math.cos(phi)
        const c = auroraColors[Math.floor(Math.random() * auroraColors.length)]
        cols[i*3] = c[0]; cols[i*3+1] = c[1]; cols[i*3+2] = c[2]
      }
      pGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3))
      pGeo.setAttribute('color', new THREE.BufferAttribute(cols, 3))
      const pMat = new THREE.PointsMaterial({ size: 0.022, vertexColors: true, transparent: true, opacity: 0.55, sizeAttenuation: true })
      particles = new THREE.Points(pGeo, pMat)
      scene.add(particles)

      /* ── Mouse parallax ── */
      let mx = 0, my = 0
      const onMouse = (e) => {
        mx = (e.clientX / window.innerWidth - 0.5) * 2
        my = (e.clientY / window.innerHeight - 0.5) * 2
      }
      window.addEventListener('mousemove', onMouse)

      /* ── Scroll-driven rotation (igloo.inc shard reveal) ── */
      let scrollY = 0
      const onScroll = () => { scrollY = window.scrollY }
      window.addEventListener('scroll', onScroll, { passive: true })

      /* ── Resize ── */
      const onResize = () => {
        cam.aspect = window.innerWidth / window.innerHeight
        cam.updateProjectionMatrix()
        renderer.setSize(window.innerWidth, window.innerHeight)
      }
      window.addEventListener('resize', onResize)

      /* ── Animate ── */
      let t = 0
      const animate = () => {
        raf = requestAnimationFrame(animate)
        t += 0.006

        // Subtle group rotation — like igloo.inc camera drift
        group.rotation.y += (mx * 0.06 - group.rotation.y) * 0.03
        group.rotation.x += (-my * 0.04 - group.rotation.x) * 0.03

        // Scroll-driven tilt
        const scrollNorm = scrollY / (document.body.scrollHeight - window.innerHeight || 1)
        group.position.z = -scrollNorm * 4

        // Slow base spin
        group.rotation.y += 0.002

        // Animate rings
        group.children.forEach(child => {
          if (child.userData.rotSpeed) {
            if (child.userData.axis === 0) child.rotation.z += child.userData.rotSpeed
            if (child.userData.axis === 1) child.rotation.x += child.userData.rotSpeed
            if (child.userData.axis === 2) child.rotation.y += child.userData.rotSpeed
          }
        })

        // Particle drift
        particles.rotation.y = t * 0.015
        particles.rotation.x = Math.sin(t * 0.08) * 0.04

        renderer.render(scene, cam)
      }
      animate()

      cleanup = () => {
        cancelAnimationFrame(raf)
        window.removeEventListener('mousemove', onMouse)
        window.removeEventListener('scroll', onScroll)
        window.removeEventListener('resize', onResize)
        renderer.dispose()
      }
    })()
    return () => cleanup?.()
  }, [])

  /* ═══════════════════════════════════════════════════════
     THREE.JS — PARTICLE SECTION
     igloo.inc footer: morphing particle sim
  ═══════════════════════════════════════════════════════ */
  useEffect(() => {
    const canvas = particleCanvasRef.current
    if (!canvas) return
    let raf2, renderer2, scene2, cam2, points, cleanup2

    ;(async () => {
      const THREE = await import('three')

      renderer2 = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true })
      renderer2.setPixelRatio(Math.min(window.devicePixelRatio, 2))
      const W = canvas.clientWidth || window.innerWidth
      const H = canvas.clientHeight || window.innerHeight * 0.6
      renderer2.setSize(W, H)

      scene2 = new THREE.Scene()
      cam2 = new THREE.PerspectiveCamera(60, W / H, 0.1, 100)
      cam2.position.set(0, 0, 5)

      const COUNT = 4000
      const geo = new THREE.BufferGeometry()
      const positions = new Float32Array(COUNT * 3)
      const basePos = new Float32Array(COUNT * 3)    // sphere target
      const codePos = new Float32Array(COUNT * 3)    // code/grid target
      const colors = new Float32Array(COUNT * 3)

      /* Build sphere positions */
      for (let i = 0; i < COUNT; i++) {
        const theta = Math.random() * Math.PI * 2
        const phi = Math.acos(2 * Math.random() - 1)
        const r = 2.2 + Math.random() * 0.3
        basePos[i*3]   = r * Math.sin(phi) * Math.cos(theta)
        basePos[i*3+1] = r * Math.sin(phi) * Math.sin(theta)
        basePos[i*3+2] = r * Math.cos(phi)
      }

      /* Build code-cube grid positions */
      const side = Math.cbrt(COUNT) | 0
      let ci = 0
      for (let x = 0; x < side + 3; x++) {
        for (let y = 0; y < side + 3; y++) {
          for (let z = 0; z < side + 3; z++) {
            if (ci >= COUNT) break
            codePos[ci*3]   = (x - side/2) * 0.28
            codePos[ci*3+1] = (y - side/2) * 0.28
            codePos[ci*3+2] = (z - side/2) * 0.28
            ci++
          }
          if (ci >= COUNT) break
        }
        if (ci >= COUNT) break
      }

      /* Colors — aurora */
      const aCols = [[0.30,0.78,0.94],[0.48,0.94,0.75],[0.48,0.36,0.96]]
      for (let i = 0; i < COUNT; i++) {
        const c = aCols[i % 3]
        colors[i*3] = c[0]; colors[i*3+1] = c[1]; colors[i*3+2] = c[2]
        positions[i*3] = basePos[i*3]
        positions[i*3+1] = basePos[i*3+1]
        positions[i*3+2] = basePos[i*3+2]
      }

      geo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
      geo.setAttribute('color', new THREE.BufferAttribute(colors, 3))
      const mat = new THREE.PointsMaterial({ size: 0.018, vertexColors: true, transparent: true, opacity: 0.7, sizeAttenuation: true })
      points = new THREE.Points(geo, mat)
      scene2.add(points)

      let morphT = 0
      let direction = 1   // 1 = towards cube, -1 = towards sphere
      let mix = 0
      let t2 = 0

      const ro = new ResizeObserver(() => {
        const w = canvas.clientWidth; const h = canvas.clientHeight
        renderer2.setSize(w, h)
        cam2.aspect = w / h; cam2.updateProjectionMatrix()
      })
      ro.observe(canvas)

      /* Section observer to trigger morph */
      const sectionObs = new IntersectionObserver(entries => {
        if (entries[0].isIntersecting) direction = 1
        else direction = 0
      }, { threshold: 0.2 })
      sectionObs.observe(canvas.closest('#particle-section') || canvas)

      const animate2 = () => {
        raf2 = requestAnimationFrame(animate2)
        t2 += 0.006

        // Oscillate between sphere and cube over 4 seconds each
        morphT += 0.003 * direction
        mix = (Math.sin(morphT) * 0.5 + 0.5)

        const posArr = geo.attributes.position.array
        for (let i = 0; i < COUNT; i++) {
          posArr[i*3]   = basePos[i*3]   + (codePos[i*3]   - basePos[i*3])   * mix
          posArr[i*3+1] = basePos[i*3+1] + (codePos[i*3+1] - basePos[i*3+1]) * mix
          posArr[i*3+2] = basePos[i*3+2] + (codePos[i*3+2] - basePos[i*3+2]) * mix
        }
        geo.attributes.position.needsUpdate = true

        points.rotation.y = t2 * 0.12
        points.rotation.x = Math.sin(t2 * 0.15) * 0.1

        renderer2.render(scene2, cam2)
      }
      animate2()

      cleanup2 = () => {
        cancelAnimationFrame(raf2)
        ro.disconnect()
        sectionObs.disconnect()
        renderer2.dispose()
      }
    })()
    return () => cleanup2?.()
  }, [])

  const handleSubmit = (e) => { e.preventDefault(); setSubmitted(true) }

  /* ──────────────────────── RENDER ──────────────────────── */
  return (
    <>
      {/* Loader */}
      <div id="loader" ref={loaderRef}>
        <div className="loader-text">ILLYAS.V</div>
        <div className="loader-bar-wrap">
          <div className="loader-bar" ref={loaderBarRef} />
        </div>
        <div className="loader-pct" ref={loaderPctRef}>0%</div>
      </div>

      {/* Custom cursor */}
      <div id="kael-cursor" ref={cursorRef}>
        <div className="cursor-dot" />
      </div>
      <div className="cursor-ring" ref={cursorRingRef} />

      {/* ── NAV ── */}
      <nav id="nav" className={navStuck ? 'stuck' : ''}>
        <a href="#" className="nav-logo">ILLYAS<span style={{ color: 'var(--aurora-4)' }}>.</span>V</a>
        <ul className={`nav-links${menuOpen ? ' open' : ''}`}>
          {[['About','01'],['Services','02'],['Work','03'],['Stack','04'],['Contact','05']].map(([l,n]) => (
            <li key={l}>
              <a href={`#${l.toLowerCase()}`} data-n={n} onClick={() => setMenuOpen(false)}>{l}</a>
            </li>
          ))}
        </ul>
        <a href="#contact" className="nav-cta" onClick={() => setMenuOpen(false)}>Hire Me</a>
        <button className="hamburger" aria-label="menu" onClick={() => setMenuOpen(v => !v)}>
          <span style={menuOpen ? {transform:'rotate(45deg) translate(4px,4px)'} : {}} />
          <span style={menuOpen ? {opacity:0} : {}} />
          <span style={menuOpen ? {transform:'rotate(-45deg) translate(4px,-4px)'} : {}} />
        </button>
      </nav>

      <main>

        {/* ════════════════════════════ HERO */}
        <section id="hero">
          <canvas ref={heroCanvasRef} id="hero-canvas" aria-hidden="true" />

          <p className="hero-tag">Full Stack Web Developer</p>

          <h1 className="hero-title">
            <span className="line"><span className="word">I BUILD</span></span>
            <span className="line">
              <span className="word outline">DIGITAL</span>
            </span>
            <span className="line"><span className="word">WORLDS.</span></span>
          </h1>

          <p className="hero-sub">
            Code that performs. Interfaces that obsess. Systems that scale.
            <br />Available for ambitious projects.
          </p>

          <div className="hero-bottom">
            <div className="hero-scroll">
              <div className="hero-scroll-track"><div className="hero-scroll-nub" /></div>
              <span className="hero-scroll-label">Scroll</span>
            </div>
            <div className="hero-cta-group">
              <a href="#work" className="btn-ice">View Work</a>
              <a href="#contact" className="btn-ghost">Let's Talk</a>
            </div>
          </div>

          <div className="hero-index">001 / 005</div>
        </section>

        {/* ════════════════════════════ MARQUEE */}
        <div className="marquee-section">
          <div className="marquee-inner">
            {[
              'Next.js','◆','Node.js','◆','Three.js','◆','Shopify','◆','WordPress',
              '◆','n8n Automation','◆','WhatsApp API','◆','MongoDB','◆','GSAP',
              '◆','Tailwind CSS','◆','eCommerce','◆','SaaS','◆','Full Stack',
              '◆','Next.js','◆','Node.js','◆','Three.js','◆','Shopify','◆','WordPress',
              '◆','n8n Automation','◆','WhatsApp API','◆','MongoDB','◆','GSAP',
              '◆','Tailwind CSS','◆','eCommerce','◆','SaaS','◆','Full Stack','◆',
            ].map((item, i) => (
              <span key={i} className={`mq-item${item === '◆' ? ' mq-sep' : ''}`}>{item}</span>
            ))}
          </div>
        </div>

        {/* ════════════════════════════ ABOUT */}
        <section id="about" className="section-pad">
          <div className="about-grid">
            <div>
              <p className="section-tag sr">About</p>
              <h2 className="section-heading sr sr-d1">
                NOT JUST<br />
                <span className="ghost">A DEVELOPER.</span><br />
                <span className="aurora">A CRAFTSMAN.</span>
              </h2>
              <p className="about-body sr sr-d2">
                I'm Illyas — a full stack developer who treats every project as a product. I don't just write code; I build systems that solve real business problems, automate the boring parts, and look extraordinary doing it.
              </p>
              <p className="about-body sr sr-d3" style={{marginTop:'1rem'}}>
                From pixel-perfect frontends to complex backend architectures, automation pipelines to eCommerce platforms — I work across the entire stack with obsessive attention to performance and craft.
              </p>
            </div>

            <div className="sr sr-d2">
              <div className="stat-row">
                {[
                  { v: '50+', l: 'Projects shipped' },
                  { v: '4+', l: 'Years building' },
                  { v: '30+', l: 'Happy clients' },
                  { v: '∞', l: 'Lines of code' },
                ].map((s, i) => (
                  <div key={i} className="stat-block">
                    <div className="stat-val">{s.v}</div>
                    <div className="stat-label">{s.l}</div>
                  </div>
                ))}
              </div>

              <div className="shard-card sr sr-d4" style={{marginTop:'1px'}}>
                <div style={{
                  fontFamily:'var(--ff-mono)', fontSize:'.58rem',
                  letterSpacing:'.22em', textTransform:'uppercase',
                  color:'var(--aurora-4)', marginBottom:'1rem'
                }}>
                  Currently Available
                </div>
                <div style={{
                  fontFamily:'var(--ff-body)', fontSize:'.82rem',
                  fontWeight:300, color:'rgba(184,200,232,.45)', lineHeight:1.9
                }}>
                  Open to new projects, long-term contracts, and technical co-founder conversations. Response within 24h.
                </div>
                <div style={{marginTop:'1.5rem', display:'flex', gap:'.5rem', alignItems:'center'}}>
                  <span style={{width:8,height:8,borderRadius:'50%',background:'var(--aurora-1)',display:'inline-block', animation:'pulse 2s ease-in-out infinite'}} />
                  <span style={{fontFamily:'var(--ff-mono)',fontSize:'.55rem',letterSpacing:'.2em',color:'var(--aurora-1)',textTransform:'uppercase'}}>
                    Available for hire
                  </span>
                </div>
              </div>
            </div>
          </div>
          <style>{`@keyframes pulse{0%,100%{opacity:1}50%{opacity:.3}}`}</style>
        </section>

        {/* ════════════════════════════ SERVICES */}
        <section id="services" className="section-pad">
          <div style={{maxWidth:'1300px', margin:'0 auto'}}>
            <p className="section-tag sr">What I Build</p>
            <h2 className="section-heading sr sr-d1">
              SERVICES<br />
              <span className="ghost">& EXPERTISE</span>
            </h2>
          </div>
          <div className="services-grid sr sr-d2">
            {SERVICES.map((svc, i) => (
              <div key={i} className="svc-card">
                <div className="svc-halo" />
                <span className="svc-num" aria-hidden="true">{String(i+1).padStart(2,'0')}</span>
                <div className="svc-icon">{svc.icon}</div>
                <h3 className="svc-name">{svc.name}</h3>
                <p className="svc-desc">{svc.desc}</p>
                <div className="svc-tags">
                  {svc.tags.map(t => <span key={t} className="svc-tag">{t}</span>)}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ════════════════════════════ WORK */}
        <section id="work" className="section-pad">
          <div style={{maxWidth:'1300px', margin:'0 auto'}}>
            <p className="section-tag sr">Selected Work</p>
            <h2 className="section-heading sr sr-d1">
              PROJECTS<br />
              <span className="aurora">THAT DELIVERED</span>
            </h2>
          </div>
          <div className="work-list sr sr-d2">
            {PROJECTS.map((p, i) => (
              <div key={i} className="work-item">
                <span className="work-num">{String(i+1).padStart(2,'0')}</span>
                <div>
                  <div className="work-title">{p.title}</div>
                  <div style={{fontFamily:'var(--ff-mono)',fontSize:'.52rem',letterSpacing:'.18em',color:'rgba(75,200,240,.3)',textTransform:'uppercase',marginTop:'.3rem'}}>{p.type}</div>
                </div>
                <div className="work-stack">
                  {p.stack.map(t => <span key={t} className="work-tag">{t}</span>)}
                </div>
                <span className="work-arrow">↗</span>
              </div>
            ))}
          </div>
        </section>

        {/* ════════════════════════════ TECH STACK */}
        <section id="stack" className="section-pad">
          <div style={{maxWidth:'1300px', margin:'0 auto'}}>
            <p className="section-tag sr">Technology</p>
            <h2 className="section-heading sr sr-d1">
              TECH<br />
              <span className="ghost">STACK</span>
            </h2>
          </div>
          <div className="stack-grid sr sr-d2">
            {STACK.map((cat, i) => (
              <div key={i} className="stack-cat">
                <div className="stack-cat-label">{cat.cat}</div>
                {cat.items.map((item, j) => (
                  <div key={j} className="stack-item">
                    <span>{item.name}</span>
                    <div className="lvl">
                      {Array.from({length:5}).map((_,k) => (
                        <span key={k} style={k < item.lvl ? {background:'var(--aurora-4)', opacity: 0.7 + k*0.06} : {}} />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </section>

        {/* ════════════════════════════ PARTICLE MORPH (igloo.inc footer sim) */}
        <section id="particle-section" aria-hidden="true">
          <canvas ref={particleCanvasRef} id="particle-canvas" />
          <div className="particle-label">
            <h2>CODE IS ART</h2>
            <p>Morphing between form and function</p>
          </div>
        </section>

        {/* ════════════════════════════ CONTACT */}
        <section id="contact" className="section-pad">
          <div className="contact-grid">
            <div>
              <p className="section-tag sr">Let's Build</p>
              <h2 className="section-heading sr sr-d1">
                START A<br />
                <span className="aurora">PROJECT</span>
              </h2>
              <p className="contact-subtext sr sr-d2">
                Have an idea? I'd love to hear it. Whether you need a full build, ongoing development, or just want to explore possibilities — my inbox is open.
              </p>
              <div className="contact-details sr sr-d3">
                {[
                  { l:'Email', v:'hello@illyas.v\nnew@illyas.v' },
                  { l:'Whatsapp', v:'+91 8606746083' },
                  { l:'Location', v:'Kerala, India\nAvailable Remote · Worldwide' },
                  { l:'Response', v:'Within 24 hours' },
                ].map((row,i) => (
                  <div key={i} className="contact-row">
                    <span className="c-label">{row.l}</span>
                    <span className="c-val" style={{whiteSpace:'pre-line'}}>{row.v}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="sr sr-d2">
              {submitted ? (
                <div className="success-state">
                  <div className="success-ico">✓</div>
                  <div className="success-msg">RECEIVED</div>
                  <div className="success-sub">I'll get back to you within 24 hours.<br/>Let's build something extraordinary.</div>
                  <button
                    onClick={() => { setSubmitted(false); setForm({name:'',email:'',project:'',message:''}) }}
                    style={{marginTop:'1rem',fontFamily:'var(--ff-mono)',fontSize:'.6rem',letterSpacing:'.2em',textTransform:'uppercase',color:'var(--aurora-4)',background:'none',border:'1px solid rgba(75,200,240,.2)',padding:'.6rem 1.4rem',cursor:'none',transition:'background .3s'}}
                  >
                    Send Another
                  </button>
                </div>
              ) : (
                <form className="contact-form" onSubmit={handleSubmit}>
                  <div className="form-row">
                    <div className="fg">
                      <label htmlFor="name">Name</label>
                      <input id="name" type="text" required placeholder="Your name"
                        value={form.name} onChange={e => setForm({...form,name:e.target.value})} />
                    </div>
                    <div className="fg">
                      <label htmlFor="email">Email</label>
                      <input id="email" type="email" required placeholder="your@email.com"
                        value={form.email} onChange={e => setForm({...form,email:e.target.value})} />
                    </div>
                  </div>
                  <div className="fg">
                    <label htmlFor="project">Project Type</label>
                    <select id="project" value={form.project} onChange={e => setForm({...form,project:e.target.value})}>
                      <option value="">Select a type...</option>
                      <option>Full Stack Website</option>
                      <option>eCommerce Store</option>
                      <option>SaaS / Web App</option>
                      <option>Automation & Systems</option>
                      <option>UI/UX Design</option>
                      <option>Something else</option>
                    </select>
                  </div>
                  <div className="fg">
                    <label htmlFor="message">Tell Me About It</label>
                    <textarea id="message" placeholder="Describe your project, timeline, and goals..."
                      value={form.message} onChange={e => setForm({...form,message:e.target.value})} />
                  </div>
                  <button type="submit" className="form-btn">Send Message — Let's Build →</button>
                </form>
              )}
            </div>
          </div>
        </section>

      </main>

      {/* ── FOOTER ── */}
      <footer>
        <div className="footer-logo">ILLYAS.V</div>
        <div className="footer-copy">© {new Date().getFullYear()} · Built with Next.js & Three.js</div>
        <div className="footer-socials">
          {['GitHub','LinkedIn','WhatsApp','Instagram'].map(s => (
            <a key={s} href="#">{s}</a>
          ))}
        </div>
      </footer>
    </>
  )
}