import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { COMPANION_DISPLAY_NAMES, migratePersistedCompanionId, toLegacyPersistedCompanionId } from '../src/companions/identity.ts';

test('canonical companion labels are Sy, Suhana, Night, Cloud and Jah', () => {
  assert.deepEqual(COMPANION_DISPLAY_NAMES, { suhana: 'Suhana', sy: 'Sy', night: 'Night', cloud: 'Cloud', ja: 'Jah' });
});

test('legacy persisted companion aliases still round-trip through the compatibility boundary', () => {
  for (const [legacy, canonical] of [['raylene', 'suhana'], ['rylane', 'sy'], ['ja', 'ja']]) {
    assert.equal(migratePersistedCompanionId(legacy), canonical);
    assert.equal(toLegacyPersistedCompanionId(canonical), legacy);
  }
});

test('known visible demo surfaces do not render the retired companion display labels', () => {
  for (const path of ['src/context/AppContext.tsx','src/screens/Chat.tsx','src/screens/Comfort.tsx','src/screens/Points.tsx','src/screens/Room.tsx','src/screens/VoiceBip.tsx']) {
    assert.doesNotMatch(readFileSync(new URL('../' + path, import.meta.url), 'utf8'), /\b(?:Raylene|Rylane)\b/, path);
  }
});
