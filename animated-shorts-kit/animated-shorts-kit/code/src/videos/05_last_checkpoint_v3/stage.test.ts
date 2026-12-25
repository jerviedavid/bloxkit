import {strict as assert} from 'node:assert';
import {test} from 'node:test';
import {bridgeState, ROBLOX} from './stage';

test('the bridge retracts when Max leaves the plate and returns when he steps back', () => {
  const frame = (seconds: number) => seconds * 30;
  assert.equal(bridgeState(frame(4)).extension, 1);
  assert.equal(ROBLOX(frame(4))[0].p[2], 0);
  assert.equal(bridgeState(frame(7)).extension, 0);
  assert.equal(ROBLOX(frame(7))[0].p[2], 0.8);
  assert.equal(bridgeState(frame(9)).extension, 1);
  assert.equal(ROBLOX(frame(9))[0].p[2], 0);
});

test('Max and Kai remain on opposite platforms throughout the opening', () => {
  for (let f = 0; f < 300; f++) {
    const [max, kai] = ROBLOX(f);
    assert.ok(max.p[0] < -1.5 && kai.p[0] > 1.5);
    assert.ok(bridgeState(f).extension >= 0 && bridgeState(f).extension <= 1);
  }
});

test('Max steps rather than sliding, and Kai reacts when the bridge retracts', () => {
  const [max] = ROBLOX(4.5 * 30);
  const [, kai] = ROBLOX(6.5 * 30);
  assert.ok((max.stride ?? 0) > 0);
  assert.equal(max.ikWalk, true);
  assert.equal(kai.expr, 'scared');
});
