import {
  ColliderLayer,
  engine,
  InputAction,
  Material,
  MeshCollider,
  MeshRenderer,
  pointerEventsSystem,
  TextShape,
  Transform,
} from '@dcl/sdk/ecs'
import { Vector3 } from '@dcl/sdk/math'

type Color = { r: number; g: number; b: number; a: number }
type Vec3 = { x: number; y: number; z: number }

const COLORS = {
  floor: { r: 0.16, g: 0.19, b: 0.22, a: 1 },
  panel: { r: 0.08, g: 0.13, b: 0.18, a: 1 },
  bench: { r: 0.36, g: 0.42, b: 0.46, a: 1 },
  blue: { r: 0.18, g: 0.48, b: 0.72, a: 1 },
  gray: { r: 0.48, g: 0.52, b: 0.54, a: 1 },
  amber: { r: 0.95, g: 0.58, b: 0.08, a: 1 },
  teal: { r: 0.08, g: 0.65, b: 0.52, a: 1 },
  white: { r: 1, g: 1, b: 1, a: 1 },
} satisfies Record<string, Color>

export function main() {
  // Flat, abstract room. All visible objects are generated from SDK primitives.
  makeBox(Vector3.create(8, 0.04, 8), Vector3.create(12, 0.08, 12), COLORS.floor)
  makeBox(Vector3.create(8, 1.8, 3.15), Vector3.create(9, 3.6, 0.22), COLORS.panel)
  makeBox(Vector3.create(8, 0.78, 8), Vector3.create(5.4, 0.22, 1.8), COLORS.bench)
  makeBox(Vector3.create(5.5, 0.38, 8), Vector3.create(0.22, 0.7, 0.22), COLORS.gray)
  makeBox(Vector3.create(10.5, 0.38, 8), Vector3.create(0.22, 0.7, 0.22), COLORS.gray)

  makeText(
    'SAFETY SHIFT · TESTPUZZLE',
    Vector3.create(4.8, 2.55, 3.02),
    0.34,
    COLORS.white
  )
  makeText(
    'Fiktionales Puzzle — keine reale Sicherheitsunterweisung.',
    Vector3.create(4.8, 2.05, 3.02),
    0.2,
    COLORS.white
  )
  makeText(
    'Finde den bernsteinfarbenen Marker und klicke ihn an.',
    Vector3.create(4.8, 1.65, 3.02),
    0.2,
    COLORS.white
  )
  const status = makeText(
    'Ein lokaler Einzelspieler-Prototyp; der Zustand ist nicht synchronisiert.',
    Vector3.create(4.8, 1.25, 3.02),
    0.16,
    COLORS.white
  )

  // Abstract colored markers; only the amber sphere responds to a click.
  makeBox(Vector3.create(6.4, 1.05, 7), Vector3.create(0.58, 0.58, 0.58), COLORS.blue)
  makeBox(Vector3.create(9.6, 1.05, 7), Vector3.create(0.58, 0.58, 0.58), COLORS.gray)

  const marker = engine.addEntity()
  Transform.create(marker, {
    position: Vector3.create(8, 1.05, 7),
    scale: Vector3.create(0.72, 0.72, 0.72),
  })
  MeshRenderer.setSphere(marker)
  MeshCollider.setSphere(marker, ColliderLayer.CL_POINTER)
  Material.setPbrMaterial(marker, {
    albedoColor: COLORS.amber,
    metallic: 0,
    roughness: 0.8,
  })

  let marked = false
  pointerEventsSystem.onPointerDown(
    {
      entity: marker,
      opts: {
        button: InputAction.IA_POINTER,
        hoverText: 'Marker untersuchen',
      },
    },
    () => {
      if (marked) return
      marked = true
      Material.setPbrMaterial(marker, {
        albedoColor: COLORS.teal,
        metallic: 0,
        roughness: 0.8,
      })
      TextShape.getMutable(status).text =
        'Marker markiert. Tauscht euch über eure Beobachtung aus.'
    }
  )
}

function makeBox(position: Vec3, scale: Vec3, color: Color) {
  const entity = engine.addEntity()
  Transform.create(entity, { position, scale })
  MeshRenderer.setBox(entity)
  Material.setPbrMaterial(entity, {
    albedoColor: color,
    metallic: 0,
    roughness: 0.85,
  })
  return entity
}

function makeText(text: string, position: Vec3, fontSize: number, textColor: Color) {
  const entity = engine.addEntity()
  Transform.create(entity, { position })
  TextShape.create(entity, { text, fontSize, textColor })
  return entity
}
