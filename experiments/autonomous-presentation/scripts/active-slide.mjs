export function findActiveSlide(
  expectedSlide,
  elements = document.querySelectorAll('.slide'),
  navigation = window.__slidev__?.nav,
  styleReader = getComputedStyle,
) {
  const expected = Number(expectedSlide)
  if (!Number.isInteger(expected) || expected < 1) {
    return { ok: false, error: `Invalid requested slide number: ${expectedSlide}` }
  }

  const candidates = Array.from(elements, (element, index) => {
    const label = element.querySelector('.page')?.textContent?.trim() || ''
    const labelMatch = label.match(/^(\d+)\s*\/\s*(\d+)$/)
    const rect = element.getBoundingClientRect()
    const hasGeometry = Number.isFinite(rect.width)
      && Number.isFinite(rect.height)
      && rect.width > 0
      && rect.height > 0
    let isVisible = hasGeometry
    let ancestor = element
    while (isVisible && ancestor) {
      const style = styleReader(ancestor)
      const opacity = Number(style.opacity)
      isVisible = style.display !== 'none'
        && style.visibility === 'visible'
        && (!Number.isFinite(opacity) || opacity > 0)
      ancestor = ancestor.parentElement
    }

    return {
      index,
      slide: labelMatch ? Number(labelMatch[1]) : null,
      total: labelMatch ? Number(labelMatch[2]) : null,
      label,
      visible: isVisible,
      rect: {
        x: rect.x,
        y: rect.y,
        width: rect.width,
        height: rect.height,
        top: rect.top,
        right: rect.right,
        bottom: rect.bottom,
        left: rect.left,
      },
    }
  })

  const matching = candidates.filter(candidate => candidate.slide === expected)
  const visibleMatches = matching.filter(candidate => candidate.visible)
  const slidevCurrent = Number(navigation?.currentSlideNo)
  const slidevTotal = Number(navigation?.total)
  const markerTotal = matching.find(candidate => candidate.total)?.total
  let error

  if (Number.isInteger(slidevCurrent) && slidevCurrent > 0 && slidevCurrent !== expected) {
    error = `Slidev reports slide ${slidevCurrent}, but slide ${expected} was requested.`
  }
  else if (matching.length === 0) {
    error = `No rendered slide is labeled ${expected}.`
  }
  else if (visibleMatches.length === 0) {
    error = `Slide ${expected} is present, but its slide root is hidden or has zero geometry.`
  }
  else if (visibleMatches.length > 1) {
    error = `Slide ${expected} has ${visibleMatches.length} visible slide roots; the active slide is ambiguous.`
  }

  const active = visibleMatches.length === 1 ? visibleMatches[0] : undefined
  const useSlidevTotal = Number.isInteger(slidevTotal) && slidevTotal > 0
  return {
    ok: !error,
    error,
    requestedSlide: expected,
    activeSlide: active?.slide,
    activeIndex: active?.index ?? -1,
    pageLabel: active?.label,
    geometry: active?.rect,
    pageTotal: useSlidevTotal ? slidevTotal : markerTotal,
    pageTotalSource: useSlidevTotal ? 'Slidev navigation' : (markerTotal ? 'visible page marker' : undefined),
    candidates,
  }
}
