import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CARD_RETICLE_HEIGHT,
  CARD_RETICLE_WIDTH,
  computeMagneticTarget,
  dampValue,
  DEFAULT_RING_SIZE,
} from './cursorPhysics';

test('default mode tracks raw pointer coordinates with default ring size', () => {
  const res = computeMagneticTarget(320, 180, 'default', null);
  assert.equal(res.x, 320);
  assert.equal(res.y, 180);
  assert.equal(res.ringWidth, DEFAULT_RING_SIZE);
  assert.equal(res.ringHeight, DEFAULT_RING_SIZE);
  assert.equal(res.magnetic, false);
  assert.equal(res.mode, 'default');
});

test('button mode magnetically pulls cursor toward button center and wraps dimensions', () => {
  const buttonRect = { left: 100, top: 200, width: 140, height: 44 };
  // Pointer is at right edge of button (x=240, center=170)
  const res = computeMagneticTarget(240, 222, 'button', buttonRect);
  assert.equal(res.magnetic, true);
  assert.equal(res.mode, 'button');
  // x should be strictly pulled inward between center (170) and pointer (240)
  assert.ok(res.x > 170 && res.x < 240, `Expected magnetic x between 170 and 240, got ${res.x}`);
  assert.equal(res.y, 222);
  assert.equal(res.ringWidth, 152);
  assert.equal(res.ringHeight, 54);
  assert.equal(res.borderRadius, 999);
});

test('card mode applies subtle magnetic pull toward card center and activates Inspect label', () => {
  const cardRect = { left: 100, top: 100, width: 400, height: 500 };
  const res = computeMagneticTarget(150, 150, 'card', cardRect);
  assert.equal(res.magnetic, true);
  assert.equal(res.mode, 'card');
  assert.equal(res.label, 'Inspect');
  assert.equal(res.ringWidth, CARD_RETICLE_WIDTH);
  assert.equal(res.ringHeight, CARD_RETICLE_HEIGHT);
  // Center is (300, 350), so pointer at (150, 150) should be gently attracted right & down
  assert.ok(res.x > 150 && res.x < 300);
  assert.ok(res.y > 150 && res.y < 350);
});

test('text mode returns thin caret-like geometry without magnetic attraction', () => {
  const res = computeMagneticTarget(400, 300, 'text', {
    left: 300,
    top: 280,
    width: 240,
    height: 40,
  });
  assert.equal(res.magnetic, false);
  assert.equal(res.mode, 'text');
  assert.equal(res.ringWidth, 4);
  assert.equal(res.ringHeight, 24);
});

test('dampValue approaches target smoothly and snaps within epsilon', () => {
  const step1 = dampValue(0, 100, 14, 0.016);
  assert.ok(step1 > 0 && step1 < 100);
  const snapped = dampValue(99.98, 100, 14, 0.016);
  assert.equal(snapped, 100);
});
