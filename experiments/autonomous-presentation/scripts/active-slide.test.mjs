import assert from 'node:assert/strict'
import test from 'node:test'
import { findActiveSlide } from './active-slide.mjs'

function slide(label, { width = 100, height = 100, display = 'block', visibility = 'visible', opacity = '1' } = {}) {
  return {
    querySelector: () => ({ textContent: label }),
    getBoundingClientRect: () => ({ x: 10, y: 20, width, height, top: 20, right: 10 + width, bottom: 20 + height, left: 10 }),
    style: { display, visibility, opacity },
  }
}

const styles = element => element.style

test('selects the visible requested slide after a hidden previous slide', () => {
  const result = findActiveSlide(22, [
    slide('21 / 40', { width: 0, height: 0 }),
    slide('22 / 40'),
    slide('23 / 40', { width: 0, height: 0 }),
  ], { currentSlideNo: 22, total: 40 }, styles)

  assert.equal(result.ok, true)
  assert.equal(result.activeIndex, 1)
  assert.equal(result.activeSlide, 22)
  assert.equal(result.pageTotal, 40)
  assert.equal(result.pageTotalSource, 'Slidev navigation')
  assert.ok(result.geometry.width > 0 && result.geometry.height > 0)
})

test('fails when the requested page exists only as a hidden zero-sized slide', () => {
  const result = findActiveSlide(22, [
    slide('21 / 40', { width: 100, height: 100 }),
    slide('22 / 40', { width: 0, height: 0 }),
  ], { currentSlideNo: 22, total: 40 }, styles)

  assert.equal(result.ok, false)
  assert.match(result.error, /hidden or has zero geometry/)
  assert.equal(result.activeIndex, -1)
})

test('fails when an ancestor hides a non-zero requested slide', () => {
  const requested = slide('22 / 40')
  requested.parentElement = {
    style: { display: 'block', visibility: 'visible', opacity: '0' },
    parentElement: null,
  }
  const result = findActiveSlide(22, [requested], { currentSlideNo: 22, total: 40 }, styles)

  assert.equal(result.ok, false)
  assert.match(result.error, /hidden or has zero geometry/)
})

test('fails when the requested page disagrees with Slidev navigation', () => {
  const result = findActiveSlide(22, [slide('22 / 40')], { currentSlideNo: 21, total: 40 }, styles)

  assert.equal(result.ok, false)
  assert.match(result.error, /Slidev reports slide 21/)
})

test('uses the visible page marker count when a production build exposes no Slidev navigation', () => {
  const result = findActiveSlide(22, [slide('22 / 40')], {}, styles)

  assert.equal(result.ok, true)
  assert.equal(result.pageTotal, 40)
  assert.equal(result.pageTotalSource, 'visible page marker')
})
