import {strict as assert} from 'node:assert';
import {test} from 'node:test';
import {bridgeState, ROBLOX, TOTAL} from './stage';

const frame = (seconds: number) => seconds * 30;

test('the bridge retracts when Max leaves the plate in both demonstrations', () => {
  for (const [pressed, released, restored] of [[5, 7, 11], [39, 42, 45]]) {
    assert.equal(bridgeState(frame(pressed)).extension, 1);
    assert.equal(ROBLOX(frame(pressed))[0].p[2], 0);
    assert.equal(bridgeState(frame(released)).extension, 0);
    assert.equal(ROBLOX(frame(released))[0].p[2], 0.8);
    assert.equal(bridgeState(frame(restored)).extension, 1);
    assert.equal(ROBLOX(frame(restored))[0].p[2], 0);
  }
});

test('the bridge starts closed, opens for Kai, and stays open after he locks it', () => {
  assert.equal(bridgeState(frame(25)).extension, 0);
  assert.equal(bridgeState(frame(31)).extension, 1);
  assert.equal(bridgeState(frame(75)).lock, 1);
  const [max] = ROBLOX(frame(82));
  assert.ok(max.p[0] > -1.5 && max.p[0] < 1.5);
  assert.equal(bridgeState(frame(82)).extension, 1);
});

test('the two characters finish on the far platform without overlapping', () => {
  const [max, kai] = ROBLOX(frame(88));
  assert.ok(max.p[0] > 1.5 && kai.p[0] > 1.5);
  assert.ok(Math.hypot(max.p[0] - kai.p[0], max.p[2] - kai.p[2]) > 0.6);
});

test('moving characters use a walking gait', () => {
  assert.ok((ROBLOX(frame(15))[0].stride ?? 0) > 0);
  assert.ok((ROBLOX(frame(33))[1].stride ?? 0) > 0);
  assert.ok((ROBLOX(frame(82))[0].stride ?? 0) > 0);
});

test('characters stay separated and only cross an extended bridge', () => {
  assert.equal(TOTAL, frame(90));
  for (let f = 0; f < TOTAL; f++) {
    const [max, kai] = ROBLOX(f);
    assert.ok(Math.hypot(max.p[0] - kai.p[0], max.p[2] - kai.p[2]) > 0.6, `overlap at frame ${f}`);
    for (const character of [max, kai]) {
      if (character.p[0] > -1.5 && character.p[0] < 1.5) {
        assert.ok(bridgeState(f).extension > 0.99, `crossing without bridge at frame ${f}`);
      }
    }
  }
});
