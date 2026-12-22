let context: AudioContext | undefined
let noise: AudioBuffer | undefined
let lastTick = -1

export function playNavSound(kind: 'open' | 'tick') {
  if (document.documentElement.hasAttribute('data-muted') || !window.AudioContext) return
  if (!context && navigator.userActivation && !navigator.userActivation.hasBeenActive) return
  const audio = context ??= new AudioContext()
  if (audio.state !== 'running') void audio.resume().catch(() => {})
  const now = audio.currentTime
  const pitch = .98 + Math.random() * .04

  function envelope(peak: number, attack: number, length: number) {
    const gain = audio.createGain()
    gain.gain.setValueAtTime(0, now)
    gain.gain.linearRampToValueAtTime(peak, now + attack)
    gain.gain.exponentialRampToValueAtTime(.0001, now + length)
    gain.connect(audio.destination)
    return gain
  }

  function tone(from: number, to: number, sweep: number, peak: number, attack: number, length: number) {
    const wave = audio.createOscillator()
    wave.frequency.setValueAtTime(from * pitch, now)
    wave.frequency.exponentialRampToValueAtTime(to * pitch, now + sweep)
    wave.connect(envelope(peak, attack, length))
    wave.start(now)
    wave.stop(now + length)
  }

  function air(frequency: number, peak: number, attack: number, length: number) {
    if (!noise) {
      noise = audio.createBuffer(1, Math.ceil(audio.sampleRate * .065), audio.sampleRate)
      const samples = noise.getChannelData(0)
      for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1
    }
    const source = audio.createBufferSource()
    source.buffer = noise
    const filter = audio.createBiquadFilter()
    filter.type = 'bandpass'
    filter.frequency.value = frequency * pitch
    source.connect(filter).connect(envelope(peak, attack, length))
    source.start(now)
    source.stop(now + length)
  }

  if (kind === 'open') {
    tone(260, 640, .09, .34, .012, .172)
    tone(520, 1280, .09, .05, .012, .112)
    air(900, .04, .01, .06)
    lastTick = now
  } else if (now - lastTick > .045) {
    tone(2600, 2300, .029, .09, .001, .029)
    air(7000, .035, .0005, .0065)
    lastTick = now
  }
}

const hoverTargets = [
  'a[href]', 'button:enabled', '[role="button"]', 'summary',
  '.hero h1', '.tool-rows', '.badge-scene',
  '.project-entry article:has(.polaroid)',
].join(', ')

export function playHoverSound(event: PointerEvent) {
  if (event.pointerType === 'touch' || !(event.target instanceof Element)) return
  const item = event.target.closest(hoverTargets)
  if (!item || item.closest('.monogram, [inert], [aria-disabled="true"]')) return
  if (event.relatedTarget instanceof Node && item.contains(event.relatedTarget)) return
  playNavSound('tick')
}
