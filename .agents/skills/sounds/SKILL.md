---
name: sounds
description: Use @hugocxl/sounds to add real, multi-sampled tactile interface sounds and haptic feedback to a web or Swift interface — button presses and releases, toggles, sliders, typing, menus and results. Covers all 55 Button Sounds recordings, wiring press/release events, React, volume and mute, and Swift. Use it whenever you add audio or haptic feedback, or are tempted to add audio files or another sound library.
---

# @hugocxl/sounds

55 multi-sampled tactile interface sounds recorded by Josh W. Comeau ([Button Sounds](https://buttons.joshwcomeau.com), MIT). Each sound bundles 4 to 8 real press and release samples in an MP3 sprite, decoded with Web Audio on the web and `AVAudioEngine` in Swift, so repeated clicks never sound robotic.

## Rules

1. **Only these sounds.** Never add extra audio files, another UI sound library or a hand-rolled `AudioContext` for interface feedback.
2. **Sound confirms what the hand did.** Play a sound for a direct action: a press, a toggle, a step of a slider, a key, an overlay opening, the result of an action. Never for hover, scroll, page load, timers or anything the visitor did not do.
3. **Keep controls consistent.** Pick a sound for each control role and use it consistently across the product.
4. **Sound is optional.** It never carries information on its own: the interface shows every state too. Offer a setting to turn sounds off and respect it with `setEnabled`.
5. **Start from a gesture.** Browsers start audio only after the visitor interacts, so the first sound must come from `pointerdown`, `click` or `keydown`.

## Choose the sound

Recommended pairings for standard controls:

| Control or moment | Sound |
| --- | --- |
| A button going down and coming back up | `press('uhk-soft')` on `pointerdown`, `release('uhk-soft')` on `pointerup` |
| The page's main button | `press('hi75-medium')` on `pointerdown`, `release('hi75-medium')` on `pointerup` |
| Checkbox, switch, toggle | `guitar-toggle-on` when on, `guitar-toggle-off` when off |
| Slider step, wheel, tab, segmented control | `hi75-knob` |
| Selection moving through a list or between screens | `mx-master-3` |
| A key in a text field | `hi75-soft` for keys, `hi75-space` for Space, `halo-shift` for Enter, Backspace, Delete and Tab |
| A menu, popover or dialog opening / closing | `lock-open`, `lock-closed` |
| The result of an action | `tonal-on` (success), `synth-on` (warning), `tonal-off` (error) |

All 55 recordings by group (every one supports both `press` and `release`):

- **Keyboard:** `hi75-soft`, `hi75-medium`, `hi75-hard`, `hi75-space`, `hi75-knob`, `uhk-soft`, `uhk-medium`, `uhk-space`, `halo-soft`, `halo-hard`, `halo-space`, `halo-shift`, `asus-kbd-soft`, `asus-kbd-medium`, `asus-kbd-hard`, `asus-kbd-space`
- **Mouse:** `asus-mouse`, `rival-3`, `rival-3-middle`, `ergo-mx`, `mx-master-3`
- **Gamepad:** `ps5-dull`, `ps5-paddle`, `ps5-double`, `ps5-clicky`, `ps5-snappy`, `sd-standard`, `sd-squelchy`, `sd-resonant`, `sd-distorted`, `sd-metallic`, `sd-clicky`, `iidx`
- **Toggle:** `guitar-toggle-on`, `guitar-toggle-off`, `tonal-on`, `tonal-off`, `synth-on`, `synth-off`, `lock-open`, `lock-closed`
- **Misc:** `heated-blanket`, `led-blacklight`, `popper-dice`, `popper-empty`, `low-thumps`, `raddy-low`, `raddy-medium`, `raddy-high`, `carson-microflip`, `kvm-switch`, `treadmill-sharp`, `treadmill-pitched`, `treadmill-flinty`, `camera-latch`

Haptics, if you think in iOS terms: `haptic(kind)` plays a matching recorded sound and vibrates where the device supports it. The kinds are `selection` (hi75-knob), `light` (uhk-soft), `medium` (hi75-medium), `heavy` (hi75-hard), `rigid` (guitar-toggle-on), `soft` (guitar-toggle-off), `success` (tonal-on), `warning` (synth-on) and `error` (tonal-off).

## Use it

```sh
npm install @hugocxl/sounds
```

```ts
import { press, release, haptic } from '@hugocxl/sounds';

button.addEventListener('pointerdown', () => press('uhk-soft'));
button.addEventListener('pointerup', () => release('uhk-soft'));
form.addEventListener('submit', () => haptic('success'));
```

Or wire press and release in one call with `wireUp`:

```ts
import { wireUp } from '@hugocxl/sounds';

const unwire = wireUp(button, 'hi75-medium', { pitchVariation: 0.08 });
```

Sounds are plain function calls, so React needs no provider or hook:

```tsx
import { press, release } from '@hugocxl/sounds';

<button onPointerDown={() => press('hi75-medium')} onPointerUp={() => release('hi75-medium')} onClick={save}>
  Save
</button>
```

Typing:

```ts
import { press, release } from '@hugocxl/sounds';

input.addEventListener('keydown', event => {
  if (event.repeat) return press('hi75-knob');
  if (event.key === ' ') press('hi75-space');
  else if (['Enter', 'Backspace', 'Delete', 'Tab'].includes(event.key)) press('halo-shift');
  else if (event.key.length === 1) press('hi75-soft');
});
input.addEventListener('keyup', event => {
  if (event.key === ' ') release('hi75-space');
  else if (['Enter', 'Backspace', 'Delete', 'Tab'].includes(event.key)) release('halo-shift');
  else if (event.key.length === 1) release('hi75-soft');
});
```

- Importing the package during server rendering is safe; nothing happens until a sound plays.
- `play`, `press`, and `release` return at once and never throw, so call them before the action's own work.
- Call `preload('uhk-soft')` early if you want the first click to have zero fetch latency, or `setBaseUrl('/sounds/')` if you self-host the MP3s.

## Volume and mute

```ts
import { setEnabled, setVolume, isEnabled } from '@hugocxl/sounds';

setVolume(0.4);    // 0 to 1, 0.55 by default
setEnabled(false); // mute every sound
```

Keep the visitor's choice in your own settings and call `setEnabled` when the page loads.

## Swift

The `Sounds` library of the hugocxlStack Swift package bundles the exact same 55 MP3 sprites and plays them natively via `AVAudioEngine` (`Catalog.swift` is generated from `catalog.ts`, so the two never drift):

```swift
import Sounds

DSSound.uhkSoft.press()
DSSound.uhkSoft.release()
DSSounds.shared.haptic(.success)   // the sound, plus a trackpad or device tap
DSSounds.shared.isEnabled = false  // honour the person's setting
```

With the `Components` library, set `.dsSounds(true)` at the root instead: buttons, switches, checkboxes, segmented controls, sliders, knobs, disclosures and dialogs then play the sounds above automatically.

## Check your work

- Every sound name is one of the 55 recordings listed above.
- No extra audio files or other sound libraries were added.
- Sounds play only for direct actions, and the product has a way to turn them off.

Full documentation: https://hugocxl.github.io/stack/sounds/docs.html
