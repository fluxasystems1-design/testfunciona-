'use client'

import { useEffect, useRef, useState } from 'react'

/** Posiciones en espacio local del modelo (tras centrar bbox); sirven para distancia al hit y para la cámara al volar. */
const ZONAS = [
  {
    id: 'sien-izq',
    label: 'Sien izquierda',
    puntaje: 4,
    color: '#C0394F',
    posicion: { x: -0.13, y: 0.08, z: 0.02 },
    camara: { x: -0.18, y: 0.08, z: 0.5 },
  },
  {
    id: 'sien-der',
    label: 'Sien derecha',
    puntaje: 4,
    color: '#C0394F',
    posicion: { x: 0.13, y: 0.08, z: 0.02 },
    camara: { x: 0.18, y: 0.08, z: 0.5 },
  },
  {
    id: 'frente-izq',
    label: 'Frente izquierda',
    puntaje: 2,
    color: '#C0394F',
    posicion: { x: -0.06, y: 0.18, z: 0.09 },
    camara: { x: -0.05, y: 0.18, z: 0.52 },
  },
  {
    id: 'frente-der',
    label: 'Frente derecha',
    puntaje: 2,
    color: '#C0394F',
    posicion: { x: 0.06, y: 0.18, z: 0.09 },
    camara: { x: 0.05, y: 0.18, z: 0.52 },
  },
  {
    id: 'frente-centro',
    label: 'Frente centro',
    puntaje: 2,
    color: '#C0394F',
    posicion: { x: 0, y: 0.2, z: 0.09 },
    camara: { x: 0, y: 0.2, z: 0.52 },
  },
  {
    id: 'ojo-izq',
    label: 'Ojo izquierdo',
    puntaje: 3,
    color: '#C0394F',
    posicion: { x: -0.06, y: 0.07, z: 0.12 },
    camara: { x: -0.1, y: 0.07, z: 0.5 },
  },
  {
    id: 'ojo-der',
    label: 'Ojo derecho',
    puntaje: 3,
    color: '#C0394F',
    posicion: { x: 0.06, y: 0.07, z: 0.12 },
    camara: { x: 0.1, y: 0.07, z: 0.5 },
  },
  {
    id: 'corona',
    label: 'Parte superior',
    puntaje: 2,
    color: '#C0394F',
    posicion: { x: 0, y: 0.26, z: 0.01 },
    camara: { x: 0, y: 0.35, z: 0.42 },
  },
  {
    id: 'nuca',
    label: 'Nuca',
    puntaje: 1,
    color: '#C0394F',
    posicion: { x: 0, y: 0.08, z: -0.12 },
    camara: { x: 0, y: 0.08, z: -0.52 },
  },
  {
    id: 'occipital-izq',
    label: 'Occipital izquierdo',
    puntaje: 2,
    color: '#C0394F',
    posicion: { x: -0.08, y: 0.12, z: -0.1 },
    camara: { x: -0.1, y: 0.12, z: -0.5 },
  },
  {
    id: 'occipital-der',
    label: 'Occipital derecho',
    puntaje: 2,
    color: '#C0394F',
    posicion: { x: 0.08, y: 0.12, z: -0.1 },
    camara: { x: 0.1, y: 0.12, z: -0.5 },
  },
  {
    id: 'mandibula-izq',
    label: 'Mandíbula izquierda',
    puntaje: 1,
    color: '#C0394F',
    posicion: { x: -0.09, y: -0.04, z: 0.08 },
    camara: { x: -0.12, y: -0.04, z: 0.5 },
  },
  {
    id: 'mandibula-der',
    label: 'Mandíbula derecha',
    puntaje: 1,
    color: '#C0394F',
    posicion: { x: 0.09, y: -0.04, z: 0.08 },
    camara: { x: 0.12, y: -0.04, z: 0.5 },
  },
]

/** Radio en espacio local del modelo para mezclar color hacia la zona (sin mallas separadas). */
const ZONA_HIGHLIGHT_RADIUS = 0.11

function initVertexPainOverlay(THREE, model) {
  const base = new THREE.Color('#e8e0e4')
  const br = base.r
  const bg = base.g
  const bb = base.b

  model.traverse((child) => {
    if (!child.isMesh || !child.geometry) return
    const geo = child.geometry
    const posAttr = geo.attributes.position
    if (!posAttr) return
    const n = posAttr.count
    const arr = new Float32Array(n * 3)
    for (let i = 0; i < n; i++) {
      const j = i * 3
      arr[j] = br
      arr[j + 1] = bg
      arr[j + 2] = bb
    }
    geo.setAttribute('color', new THREE.BufferAttribute(arr, 3))
    geo.userData._painBaseColors = new Float32Array(arr)
    geo.userData._painVertexOverlay = true

    const mats = Array.isArray(child.material)
      ? child.material
      : [child.material]
    mats.forEach((mat) => {
      if (!mat) return
      mat.vertexColors = true
      if (mat.color) mat.color.set(0xffffff)
    })
  })
}

function applyVertexZoneHighlight(THREE, model, selectedIds, highlightHex) {
  const hi = new THREE.Color(highlightHex)
  const hr = hi.r
  const hg = hi.g
  const hb = hi.b
  const r = ZONA_HIGHLIGHT_RADIUS

  model.traverse((child) => {
    if (!child.isMesh || !child.geometry?.userData._painVertexOverlay) return
    const geo = child.geometry
    const pos = geo.attributes.position.array
    const col = geo.attributes.color.array
    const baseArr = geo.userData._painBaseColors
    if (!baseArr || !pos || !col) return

    const n = baseArr.length / 3
    const anchors = []
    for (let s = 0; s < selectedIds.length; s++) {
      const z = ZONAS.find((zz) => zz.id === selectedIds[s])
      if (z) anchors.push(z.posicion)
    }

    for (let i = 0; i < n; i++) {
      const ix = i * 3
      const px = pos[ix]
      const py = pos[ix + 1]
      const pz = pos[ix + 2]
      let w = 0
      for (let a = 0; a < anchors.length; a++) {
        const p = anchors[a]
        const dx = px - p.x
        const dy = py - p.y
        const dz = pz - p.z
        const d = Math.sqrt(dx * dx + dy * dy + dz * dz)
        const t = Math.max(0, 1 - d / r)
        const influence = t * t
        if (influence > w) w = influence
      }
      const b0 = baseArr[ix]
      const b1 = baseArr[ix + 1]
      const b2 = baseArr[ix + 2]
      col[ix] = b0 + (hr - b0) * w
      col[ix + 1] = b1 + (hg - b1) * w
      col[ix + 2] = b2 + (hb - b2) * w
    }
    geo.attributes.color.needsUpdate = true
  })
}

export default function PainMap({ colorPrimario, onTerminar }) {
  const mountRef = useRef(null)
  const sceneRef = useRef(null)
  const rendererRef = useRef(null)
  const cameraRef = useRef(null)
  const controlsRef = useRef(null)
  const modelRef = useRef(null)
  const mundoZonaRef = useRef({})
  const frameRef = useRef(null)
  const applyHighlightRef = useRef(null)
  const seleccionadasRef = useRef([])
  const [seleccionadas, setSeleccionadas] = useState([])
  const [ripple, setRipple] = useState(null)
  const [cargando, setCargando] = useState(true)
  const [isDesktop, setIsDesktop] = useState(false)
  const [isLarge, setIsLarge] = useState(false)

  useEffect(() => {
    const check = () => {
      const w = window.innerWidth
      setIsDesktop(w >= 768)
      setIsLarge(w >= 1024)
    }
    check()
    window.addEventListener('resize', check)
    return () => window.removeEventListener('resize', check)
  }, [])

  useEffect(() => {
    window.dispatchEvent(new Event('resize'))
  }, [isDesktop, isLarge])

  useEffect(() => {
    seleccionadasRef.current = seleccionadas
  }, [seleccionadas])

  useEffect(() => {
    applyHighlightRef.current?.(seleccionadas, colorPrimario)
  }, [seleccionadas, colorPrimario])

  useEffect(() => {
    let activo = true
    let rippleTimeoutId = null
    const disposers = []

    async function init() {
      const THREE = await import('three')
      const { GLTFLoader } = await import(
        'three/examples/jsm/loaders/GLTFLoader.js'
      )
      const { OrbitControls } = await import(
        'three/examples/jsm/controls/OrbitControls.js'
      )

      const el = mountRef.current
      if (!el || !activo) return

      const w = el.clientWidth
      const h = Math.max(el.clientHeight, 350)

      /* Fondo del lienzo transparente: canal alpha + clear sin opacidad */
      const renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      })
      renderer.setSize(w, h)
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
      renderer.setClearColor(0x000000, 0)
      if (THREE.SRGBColorSpace) {
        renderer.outputColorSpace = THREE.SRGBColorSpace
      }
      renderer.toneMapping = THREE.ACESFilmicToneMapping
      renderer.toneMappingExposure = 1.05
      renderer.domElement.style.display = 'block'
      renderer.domElement.style.width = '100%'
      renderer.domElement.style.height = '100%'
      renderer.domElement.style.touchAction = 'none'
      renderer.domElement.setAttribute(
        'title',
        'Arrastra para rotar. Toca la cabeza para marcar zonas de dolor.'
      )
      el.appendChild(renderer.domElement)
      rendererRef.current = renderer

      const scene = new THREE.Scene()
      sceneRef.current = scene

      const camera = new THREE.PerspectiveCamera(
        w < 400 ? 50 : w < 1024 ? 46 : 42,
        w / h,
        0.01,
        100
      )
      camera.position.set(0, 0.05, 0.28)
      cameraRef.current = camera

      scene.add(new THREE.AmbientLight(0xffffff, 1.15))
      const dirLight = new THREE.DirectionalLight(0xffffff, 1.45)
      dirLight.position.set(1.2, 2.2, 1.8)
      scene.add(dirLight)
      const fillLight = new THREE.DirectionalLight(0xffffff, 0.75)
      fillLight.position.set(-1.2, 0.4, -1)
      scene.add(fillLight)
      const rim = new THREE.DirectionalLight(0xffffff, 0.45)
      rim.position.set(0, 0.5, -2)
      scene.add(rim)

      const controls = new OrbitControls(camera, renderer.domElement)
      controls.enableDamping = true
      controls.dampingFactor = 0.08
      controls.minDistance = 0.12
      controls.maxDistance = 0.72
      controls.enablePan = false
      controls.target.set(0, 0.02, 0)
      controls.update()
      controlsRef.current = controls

      const raycaster = new THREE.Raycaster()
      const mouse = new THREE.Vector2()

      function clientCoords(e) {
        if (e.changedTouches && e.changedTouches.length > 0) {
          return {
            clientX: e.changedTouches[0].clientX,
            clientY: e.changedTouches[0].clientY,
          }
        }
        if (e.touches && e.touches.length > 0) {
          return {
            clientX: e.touches[0].clientX,
            clientY: e.touches[0].clientY,
          }
        }
        return { clientX: e.clientX, clientY: e.clientY }
      }

      function onPointerPick(e) {
        if (!modelRef.current) return
        const rect = renderer.domElement.getBoundingClientRect()
        const { clientX, clientY } = clientCoords(e)
        mouse.x = ((clientX - rect.left) / rect.width) * 2 - 1
        mouse.y = -((clientY - rect.top) / rect.height) * 2 + 1
        raycaster.setFromCamera(mouse, camera)

        const meshes = []
        modelRef.current.traverse((child) => {
          if (child.isMesh) meshes.push(child)
        })

        const hits = raycaster.intersectObjects(meshes, true)
        if (hits.length > 0) {
          const punto = hits[0].point

          let zonaMasCercana = null
          let distMin = Infinity
          ZONAS.forEach((zona) => {
            const wp = mundoZonaRef.current[zona.id]
            if (!wp) return
            const dx = punto.x - wp.x
            const dy = punto.y - wp.y
            const dz = punto.z - wp.z
            const dist = Math.sqrt(dx * dx + dy * dy + dz * dz)
            if (dist < distMin) {
              distMin = dist
              zonaMasCercana = zona
            }
          })

          if (zonaMasCercana && distMin < 0.25) {
            const rect2 = renderer.domElement.getBoundingClientRect()
            setRipple({ x: clientX - rect2.left, y: clientY - rect2.top })
            if (rippleTimeoutId) clearTimeout(rippleTimeoutId)
            rippleTimeoutId = setTimeout(() => {
              rippleTimeoutId = null
              setRipple(null)
            }, 600)

            setSeleccionadas((prev) =>
              prev.includes(zonaMasCercana.id)
                ? prev.filter((id) => id !== zonaMasCercana.id)
                : [...prev, zonaMasCercana.id]
            )
          }
        }
      }

      renderer.domElement.addEventListener('click', onPointerPick)
      disposers.push(() =>
        renderer.domElement.removeEventListener('click', onPointerPick)
      )
      renderer.domElement.addEventListener('touchend', onPointerPick, {
        passive: true,
      })
      disposers.push(() =>
        renderer.domElement.removeEventListener('touchend', onPointerPick)
      )

      function onResize() {
        if (!activo || !mountRef.current) return
        const w2 = mountRef.current.clientWidth
        const h2 = Math.max(mountRef.current.clientHeight, 350)
        camera.aspect = w2 / h2
        camera.fov = w2 < 400 ? 50 : w2 < 1024 ? 46 : 42
        camera.updateProjectionMatrix()
        renderer.setSize(w2, h2)
      }
      window.addEventListener('resize', onResize)
      disposers.push(() => window.removeEventListener('resize', onResize))

      if (typeof ResizeObserver !== 'undefined') {
        const ro = new ResizeObserver(() => onResize())
        ro.observe(el)
        disposers.push(() => ro.disconnect())
      }

      function fitCameraToModel(model) {
        model.updateMatrixWorld(true)
        const box = new THREE.Box3().setFromObject(model)
        const center = box.getCenter(new THREE.Vector3())
        const size = box.getSize(new THREE.Vector3())
        const maxDim2 = Math.max(size.x, size.y, size.z)
        const dist = maxDim2 * 2.8
        camera.position.set(center.x, center.y + maxDim2 * 0.1, center.z + dist)
        controls.target.set(center.x, center.y, center.z)
        controls.minDistance = dist * 0.5
        controls.maxDistance = dist * 2.2
        controls.update()
      }

      const loader = new GLTFLoader()
      loader.load(
        '/models/head_study.glb',
        (gltf) => {
          if (!activo) return
          const model = gltf.scene
          const box = new THREE.Box3().setFromObject(model)
          const center = box.getCenter(new THREE.Vector3())
          model.position.sub(center)
          const size = box.getSize(new THREE.Vector3())
          const maxDim = Math.max(size.x, size.y, size.z, 1e-6)
          const scale = 0.38 / maxDim
          model.scale.setScalar(scale)
          scene.add(model)
          modelRef.current = model

          model.updateMatrixWorld(true)
          const mundo = {}
          ZONAS.forEach((zona) => {
            const wp = new THREE.Vector3(
              zona.posicion.x,
              zona.posicion.y,
              zona.posicion.z
            )
            model.localToWorld(wp)
            mundo[zona.id] = { x: wp.x, y: wp.y, z: wp.z }
          })
          mundoZonaRef.current = mundo

          initVertexPainOverlay(THREE, model)
          applyHighlightRef.current = (ids, prim) =>
            applyVertexZoneHighlight(THREE, model, ids, prim)
          applyHighlightRef.current(seleccionadasRef.current, colorPrimario)

          fitCameraToModel(model)
          onResize()
          setCargando(false)
        },
        undefined,
        () => {
          if (activo) setCargando(false)
        }
      )

      function animate() {
        if (!activo) return
        frameRef.current = window.requestAnimationFrame(animate)
        controls.update()
        renderer.render(scene, camera)
      }
      animate()
    }

    init()

    return () => {
      activo = false
      if (rippleTimeoutId) clearTimeout(rippleTimeoutId)
      disposers.forEach((fn) => {
        try {
          fn()
        } catch {
          /* ignore */
        }
      })
      if (frameRef.current) {
        window.cancelAnimationFrame(frameRef.current)
        frameRef.current = null
      }
      controlsRef.current?.dispose()
      controlsRef.current = null
      const renderer = rendererRef.current
      if (renderer) {
        try {
          if (mountRef.current && renderer.domElement?.parentNode) {
            mountRef.current.removeChild(renderer.domElement)
          }
        } catch {
          /* ignore */
        }
        renderer.dispose()
        rendererRef.current = null
      }
      mundoZonaRef.current = {}
      applyHighlightRef.current = null
      modelRef.current = null
      sceneRef.current = null
      cameraRef.current = null
    }
  }, [])

  function calcularPuntaje() {
    if (seleccionadas.length === 0) return 0
    return Math.max(
      ...seleccionadas.map((id) => ZONAS.find((z) => z.id === id)?.puntaje ?? 0)
    )
  }

  function volarAZona(zona) {
    const camera = cameraRef.current
    const controls = controlsRef.current
    if (!camera || !controls) return

    const destino = zona.camara
    const duracion = 600
    const inicio = Date.now()
    const desde = {
      x: camera.position.x,
      y: camera.position.y,
      z: camera.position.z,
    }
    const w = mundoZonaRef.current[zona.id] || {
      x: zona.posicion.x * 0.35,
      y: zona.posicion.y * 0.35 + 0.012,
      z: zona.posicion.z * 0.35,
    }
    const targetFin = { x: w.x, y: w.y, z: w.z }
    const desdeTarget = {
      x: controls.target.x,
      y: controls.target.y,
      z: controls.target.z,
    }

    function easeInOut(t) {
      return t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t
    }

    function animar() {
      const elapsed = Date.now() - inicio
      const t = Math.min(elapsed / duracion, 1)
      const e = easeInOut(t)
      camera.position.set(
        desde.x + (destino.x - desde.x) * e,
        desde.y + (destino.y - desde.y) * e,
        desde.z + (destino.z - desde.z) * e
      )
      controls.target.set(
        desdeTarget.x + (targetFin.x - desdeTarget.x) * e,
        desdeTarget.y + (targetFin.y - desdeTarget.y) * e,
        desdeTarget.z + (targetFin.z - desdeTarget.z) * e
      )
      controls.update()
      if (t < 1) window.requestAnimationFrame(animar)
    }
    animar()

    setSeleccionadas((prev) =>
      prev.includes(zona.id)
        ? prev.filter((id) => id !== zona.id)
        : [...prev, zona.id]
    )
  }

  return (
    <div
      className="painmap-root"
      role="region"
      aria-labelledby="painmap-titulo"
      style={{
        ['--pm-primary']: colorPrimario,
        padding: isDesktop ? '40px 60px' : '20px 16px 28px',
        maxWidth: isDesktop ? '100%' : '480px',
        margin: '0 auto',
        width: '100%',
        boxSizing: 'border-box',
      }}
    >
      <style>{`
        @keyframes entrar {
          from { opacity: 0; transform: translateY(12px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes painmap-spin {
          to { transform: rotate(360deg); }
        }
        @keyframes rippleOut {
          from { transform: scale(0.3); opacity: 1; }
          to { transform: scale(2.2); opacity: 0; }
        }
        @media (prefers-reduced-motion: reduce) {
          .painmap-loader-ring {
            animation: none !important;
            opacity: 0.85;
          }
        }
        .painmap-canvas-host {
          box-shadow:
            0 1px 0 rgba(255,255,255,0.65) inset,
            0 8px 32px rgba(107, 26, 46, 0.08),
            0 0 0 1px color-mix(in srgb, var(--pm-primary) 18%, transparent);
        }
        .painmap-zone-btn:focus-visible {
          outline: 2px solid var(--pm-primary);
          outline-offset: 2px;
        }
        .painmap-zone-btn:focus:not(:focus-visible) {
          outline: none;
        }
        .painmap-continuar:focus-visible {
          outline: 3px solid #fff;
          outline-offset: 3px;
        }
        @media (prefers-reduced-motion: reduce) {
          .painmap-anim {
            animation: none !important;
          }
        }
      `}</style>

      <div style={{ textAlign: 'center', marginBottom: '20px' }}>
        <p
          style={{
            fontSize: '12px',
            fontWeight: '700',
            color: colorPrimario,
            letterSpacing: '1px',
            textTransform: 'uppercase',
            margin: '0 0 6px',
          }}
        >
          Mapa de dolor
        </p>
        <h2
          id="painmap-titulo"
          style={{
            fontSize: isDesktop ? 'clamp(20px, 2.2vw, 26px)' : '18px',
            fontWeight: '800',
            color: '#1a1a1a',
            margin: '0 0 8px',
            lineHeight: 1.25,
            letterSpacing: '-0.02em',
          }}
        >
          ¿Dónde sientes el dolor?
        </h2>
        <p
          style={{
            fontSize: '13px',
            color: '#5c5c5c',
            margin: 0,
            maxWidth: '520px',
            marginLeft: 'auto',
            marginRight: 'auto',
            lineHeight: 1.55,
          }}
        >
          Rota la cabeza y toca la zona del dolor en el modelo, o elige en la lista.
        </p>
      </div>

      <div
        style={{
          display: isDesktop ? 'grid' : 'block',
          gridTemplateColumns: isDesktop ? '1fr 1fr' : undefined,
          gap: isDesktop ? '48px' : undefined,
          alignItems: 'start',
        }}
      >
        <div
          ref={mountRef}
          className="painmap-canvas-host"
          style={{
            width: '100%',
            height: isDesktop
              ? '480px'
              : 'clamp(320px, 80vw, 420px)',
            borderRadius: isDesktop ? '12px' : '16px',
            overflow: 'hidden',
            background: 'transparent',
            position: 'relative',
            isolation: 'isolate',
          }}
        >
          {ripple && (
            <div
              aria-hidden
              style={{
                position: 'absolute',
                left: ripple.x - 24,
                top: ripple.y - 24,
                width: 48,
                height: 48,
                borderRadius: '50%',
                border: `3px solid ${colorPrimario}`,
                pointerEvents: 'none',
                animation: 'rippleOut 0.6s ease forwards',
                zIndex: 10,
              }}
            />
          )}
          {cargando && (
            <div
              aria-live="polite"
              aria-busy="true"
              style={{
                position: 'absolute',
                inset: 0,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '12px',
                color: colorPrimario,
                fontSize: '13px',
                fontWeight: '600',
                pointerEvents: 'none',
                zIndex: 1,
                background:
                  'linear-gradient(180deg, rgba(255,255,255,0.35) 0%, rgba(255,248,250,0.5) 100%)',
              }}
            >
              <span
                className="painmap-loader-ring"
                aria-hidden
                style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '50%',
                  border: `3px solid color-mix(in srgb, ${colorPrimario} 22%, transparent)`,
                  borderTopColor: colorPrimario,
                  animation: 'painmap-spin 0.75s linear infinite',
                }}
              />
              Cargando modelo 3D…
            </div>
          )}
        </div>

        <div
          style={{
            marginTop: isDesktop ? '0' : '16px',
            minWidth: 0,
            width: '100%',
          }}
        >
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: isDesktop
                ? 'repeat(3, 1fr)'
                : 'repeat(2, 1fr)',
              gap: '8px',
              width: '100%',
              marginBottom: '16px',
            }}
          >
            {ZONAS.map((zona) => {
              const activa = seleccionadas.includes(zona.id)
              return (
                <button
                  key={zona.id}
                  type="button"
                  className="painmap-zone-btn"
                  aria-pressed={activa}
                  onClick={() => volarAZona(zona)}
                  style={{
                    padding: isDesktop ? '10px 10px' : '12px 14px',
                    minHeight: '48px',
                    WebkitTapHighlightColor: 'transparent',
                    background: activa ? colorPrimario : '#fff',
                    border: `2px solid ${activa ? colorPrimario : '#e8e4e6'}`,
                    borderRadius: '12px',
                    color: activa ? '#fff' : '#2a2a2a',
                    fontSize: isDesktop ? '11px' : '12px',
                    fontWeight: '700',
                    cursor: 'pointer',
                    textAlign: 'left',
                    transition:
                      'background 0.2s ease, border-color 0.2s ease, color 0.2s ease, box-shadow 0.2s ease',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    lineHeight: 1.35,
                    minWidth: 0,
                    boxSizing: 'border-box',
                    boxShadow: activa
                      ? `0 4px 14px color-mix(in srgb, ${colorPrimario} 35%, transparent)`
                      : '0 1px 3px rgba(0,0,0,0.04)',
                  }}
                >
                  <span
                    style={{
                      width: '10px',
                      height: '10px',
                      borderRadius: '50%',
                      background: activa ? '#fff' : colorPrimario,
                      flexShrink: 0,
                    }}
                  />
                  {zona.label}
                </button>
              )
            })}
          </div>

          {seleccionadas.length === 0 ? (
            <p
              style={{
                fontSize: '13px',
                color: '#aaa',
                margin: '0 0 16px',
                textAlign: 'center',
              }}
            >
              Selecciona una o varias zonas de dolor
            </p>
          ) : (
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '6px',
                marginBottom: '16px',
              }}
            >
              {seleccionadas.map((id) => {
                const zona = ZONAS.find((z) => z.id === id)
                return (
                  <span
                    key={id}
                    className="painmap-anim"
                    style={{
                      background: `${colorPrimario}18`,
                      color: colorPrimario,
                      border: `1px solid ${colorPrimario}44`,
                      borderRadius: '99px',
                      padding: '6px 14px',
                      fontSize: '12px',
                      fontWeight: '700',
                      animation: 'entrar 0.3s ease both',
                    }}
                  >
                    {zona?.label}
                  </span>
                )
              })}
            </div>
          )}

          {seleccionadas.length > 0 && (
            <button
              type="button"
              className="painmap-continuar painmap-anim"
              onClick={() => onTerminar(calcularPuntaje())}
              style={{
                width: '100%',
                minHeight: '52px',
                padding: '16px 18px',
                background: colorPrimario,
                border: 'none',
                borderRadius: '14px',
                color: '#fff',
                fontSize: '15px',
                fontWeight: '800',
                cursor: 'pointer',
                letterSpacing: '0.5px',
                animation: 'entrar 0.4s ease both',
                boxShadow: `0 8px 28px color-mix(in srgb, ${colorPrimario} 40%, transparent)`,
                boxSizing: 'border-box',
                transition: 'filter 0.2s ease, transform 0.2s ease',
              }}
            >
              Continuar con el test →
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
