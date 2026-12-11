import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js'

export function createChairScene(host: HTMLDivElement) {
  const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'low-power' })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75))
  renderer.toneMapping = THREE.ACESFilmicToneMapping
  renderer.toneMappingExposure = 1.25
  renderer.setClearColor(0x080808, 0)
  const scene = new THREE.Scene()
  const studio = new RoomEnvironment()
  const pmrem = new THREE.PMREMGenerator(renderer)
  const environment = pmrem.fromScene(studio, 0.04)
  studio.dispose()
  pmrem.dispose()
  scene.environment = environment.texture
  scene.environmentIntensity = 0.85

  const camera = new THREE.OrthographicCamera(-2, 2, 1.35, -1.35, 0.1, 20)
  const chair = new THREE.Group()
  scene.add(chair)
  const brass = new THREE.MeshStandardMaterial({ color: '#d6a44e', metalness: 0.87, roughness: 0.27 })
  const trim = new THREE.MeshStandardMaterial({ color: '#8b591f', metalness: 0.8, roughness: 0.35 })
  const leather = new THREE.MeshPhysicalMaterial({ color: '#17171a', roughness: 0.48, clearcoat: 0.24, clearcoatRoughness: 0.4 })
  const seam = new THREE.MeshStandardMaterial({ color: '#323034', roughness: 0.69 })

  function part(geometry: THREE.BufferGeometry, material: THREE.Material, x: number, y: number, z: number, parent = chair) {
    const mesh = new THREE.Mesh(geometry, material)
    mesh.position.set(x, y, z)
    parent.add(mesh)
    return mesh
  }

  function pad(x: number, y: number, z: number, w: number, h: number, d: number, radius: number, material: THREE.Material, parent = chair) {
    return part(new RoundedBoxGeometry(w, h, d, 3, radius), material, x, y, z, parent)
  }

  function rod(points: number[][], radius: number, material = brass) {
    const path = new THREE.CatmullRomCurve3(points.map(([x, y, z]) => new THREE.Vector3(x, y, z)))
    return part(new THREE.TubeGeometry(path, 28, radius, 10, false), material, 0, 0, 0)
  }

  const pedestal = [[0, 0], [.69, 0], [.72, .025], [.71, .055], [.66, .08], [.42, .106], [.28, .132], [.22, .19], [.18, .22], [.155, .29], [.145, .53], [.22, .545], [.23, .58], [.20, .62], [0, .62]]
  part(new THREE.LatheGeometry(pedestal.map(([r, y]) => new THREE.Vector2(r, y)), 64), brass, 0, 0, 0)
  part(new THREE.TorusGeometry(.682, .021, 10, 64), trim, 0, .052, 0).rotation.x = Math.PI / 2
  part(new THREE.CylinderGeometry(.21, .23, .045, 40), trim, 0, .225, 0)

  pad(0, .735, .045, 1.06, .19, .97, .073, brass)
  pad(0, .87, .05, 1.02, .22, .93, .103, leather)
  for (let i = -3; i <= 3; i++) pad(i * .128, .95, .075, .124, .084, .725, .04, leather)

  const back = new THREE.Group()
  back.position.set(0, 1.36, -.43)
  back.rotation.x = -.16
  chair.add(back)
  pad(0, .02, 0, 1.02, 1.05, .15, .072, brass, back)
  pad(0, .02, -.078, .945, .97, .12, .055, leather, back)
  pad(0, .02, .08, .965, .995, .20, .094, leather, back)
  pad(0, .01, -.14, .29, .055, .02, .009, trim, back)
  for (let i = -3; i <= 3; i++) {
    pad(i * .124, .02, .167, .12, .87, .083, .039, leather, back)
    if (i < 3) for (const y of [-.17, .11, .36]) {
      const tack = part(new THREE.SphereGeometry(.015, 8, 6), seam, (i + .5) * .124, y, .188, back)
      tack.scale.z = .42
    }
  }
  for (const x of [-.13, .13]) part(new THREE.CylinderGeometry(.024, .024, .25, 16), brass, x, .59, .01, back)
  pad(0, .75, .02, .57, .23, .185, .076, brass, back)
  pad(0, .75, .082, .55, .205, .17, .081, leather, back)

  for (const side of [-1, 1]) {
    const x = side * .57
    rod([[side * .43, .74, -.28], [x, .88, -.29], [x, 1.18, -.23]], .034)
    rod([[side * .43, .67, .14], [x, .77, .39], [x, 1.15, .34]], .039)
    pad(x, 1.18, .035, .19, .105, .78, .05, brass)
    pad(x, 1.24, .045, .17, .109, .72, .053, leather)
    rod([[side * .43, .72, .39], [side * .47, .56, .59], [side * .44, .28, .82], [side * .37, .21, .95]], .045)
  }
  pad(0, .53, .552, .80, .37, .13, .055, brass).rotation.x = -.47
  pad(0, .54, .614, .73, .31, .15, .061, leather).rotation.x = -.47
  for (let i = -3; i <= 3; i++) pad(i * .093, .55, .673, .088, .245, .05, .022, leather).rotation.x = -.47
  pad(0, .212, .959, .94, .075, .38, .036, brass)
  pad(0, .256, .974, .79, .022, .29, .01, leather)
  for (let i = -5; i <= 5; i++) pad(i * .065, .27, .976, .027, .009, .23, .004, seam)
  rod([[.16, .37, -.04], [.29, .38, .12], [.39, .36, .28]], .022, trim)

  function light(color: string, intensity: number, x: number, y: number, z: number) {
    const lamp = new THREE.DirectionalLight(color, intensity)
    lamp.position.set(x, y, z)
    scene.add(lamp)
  }
  light('#fff0d5', 2.25, -3, 5, 4)
  light('#ffbd63', 2.8, 2, 3, -4)
  light('#c7d7ff', .65, 4, 2, 3)

  const shadowCanvas = document.createElement('canvas')
  shadowCanvas.width = shadowCanvas.height = 128
  const ctx = shadowCanvas.getContext('2d')!
  const glow = ctx.createRadialGradient(64, 64, 0, 64, 64, 64)
  glow.addColorStop(0, 'rgba(202,146,69,0.40)')
  glow.addColorStop(.57, 'rgba(136,88,33,0.14)')
  glow.addColorStop(1, 'rgba(136,88,33,0)')
  ctx.fillStyle = glow
  ctx.fillRect(0, 0, 128, 128)
  const shadow = new THREE.CanvasTexture(shadowCanvas)
  shadow.colorSpace = THREE.SRGBColorSpace
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(3.9, 3.2), new THREE.MeshBasicMaterial({ map: shadow, transparent: true, depthWrite: false }))
  ground.rotation.x = -Math.PI / 2
  ground.position.y = -.014
  scene.add(ground)

  const frontAngle = -.22
  function draw(progress: number) {
    chair.rotation.y = THREE.MathUtils.lerp(Math.PI, frontAngle, progress)
    renderer.render(scene, camera)
  }
  function resize() {
    const width = Math.max(1, host.clientWidth)
    const height = Math.max(1, host.clientHeight)
    const halfHeight = Math.max(1.40, 1.13 * height / width)
    const halfWidth = halfHeight * width / height
    const shift = window.innerWidth >= 768 ? halfWidth * .21 : 0
    camera.position.set(-shift, 1.97, 5.2)
    camera.lookAt(-shift, 1.15, .03)
    camera.left = -halfWidth
    camera.right = halfWidth
    camera.top = halfHeight
    camera.bottom = -halfHeight
    camera.updateProjectionMatrix()
    renderer.setSize(width, height)
  }

  host.append(renderer.domElement)
  return {
    draw,
    resize,
    canvas: renderer.domElement,
    dispose() {
      host.replaceChildren()
      scene.traverse(object => {
        if (object instanceof THREE.Mesh) {
          object.geometry.dispose()
          object.material.dispose()
        }
      })
      shadow.dispose()
      environment.dispose()
      renderer.dispose()
      renderer.forceContextLoss()
    },
  }
}
