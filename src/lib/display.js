// Classify by the usable aspect ratio, including firmware reporting a band as rect.
export function profile(info) {
  const width = info.screenWidth, height = info.screenHeight
  if (info.screenShape === 'circle') return 'round'
  if (info.screenShape === 'pill-shaped') return 'pill'
  if (width > 0 && height > 0) {
    if (height >= width*2) return 'pill'
    if (height >= width*1.38) return 'pro'
    if (height >= width*1.1) return 'rect'
  }
  return 'round'
}

// Units in the 466-wide design. Leave the scene in mechanical coordinates.
// Only assembled models can be magnified without clipping the outermost parts.
export const stages = {
  round: {height:246, zoom:1},
  rect: {height:246, zoom:1},
  pro: {height:300, zoom:1.2},
  pill: {height:392, zoom:1.56}
}

export function pickPart(hit, scene, display, split, x, y) {
  const stage=stages[display], zoom=split ? 1 : stage.zoom
  return hit(scene,(x-210)/zoom,(y-stage.height/2)/zoom)
}

export function partNames(scene) {
  const names=[]
  for (const p of scene) {
    if (p.part !== 'dial' && names.indexOf(p.part) < 0) names.push(p.part)
  }
  return names
}
