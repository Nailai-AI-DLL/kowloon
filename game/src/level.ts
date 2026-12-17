export type Slice = { start: number; count: number; bounds: number[] }
export type Part = {
  pack?: number
  slices?: Slice[]
  material: string
  zone: number
  motion?: string
  vertices: number
  indices: number
}
export type Layout = {
  packs?: string[]
  batches: Part[]
  solids: number[][]
  fixtures: { pos: number[]; color: number[]; extent: number[]; radius: number; circuit?: number }[]
}
