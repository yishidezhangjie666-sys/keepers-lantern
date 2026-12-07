const tones = {
  click: [[540, 360, .065, .04]],
  page: [[380, 110, .24, .10, .00, true]],
  key: [[660, 510, .09, .08], [1040, 700, .13, .07, .08]],
  pour: [[720, 270, .40, .10, .00, true], [310, 95, .28, .09, .16, true]],
  flint: [[1700, 420, .13, .15, .00, true], [420, 68, .62, .13, .10, true]],
  gull: [[770, 1230, .15, .048], [1060, 500, .23, .049, .13]],
};

export function createAudio() {
  let context;
  let noise;
  let muted = false;
  return {
    activate() {
      if (!globalThis.AudioContext) return;
      context ??= new AudioContext();
      if (context.state === 'suspended') void context.resume().catch(() => {});
    },
    toggle() {
      muted = !muted;
      return muted;
    },
    play(name) {
      if (!context || muted || !tones[name]) return;
      for (const [from, to, duration, level, offset = 0, noisy] of tones[name]) {
        const start = context.currentTime + offset;
        const end = start + duration;
        const gain = context.createGain();
        gain.gain.setValueAtTime(.001, start);
        gain.gain.exponentialRampToValueAtTime(level, start + .015);
        gain.gain.exponentialRampToValueAtTime(.001, end);
        gain.connect(context.destination);
        let source;
        if (noisy) {
          if (!noise) {
            noise = context.createBuffer(1, context.sampleRate, context.sampleRate);
            const samples = noise.getChannelData(0);
            for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1;
          }
          source = context.createBufferSource();
          source.buffer = noise;
          const filter = context.createBiquadFilter();
          filter.type = 'bandpass';
          filter.frequency.setValueAtTime(from, start);
          filter.frequency.exponentialRampToValueAtTime(to, end);
          source.connect(filter).connect(gain);
        } else {
          source = context.createOscillator();
          source.type = name === 'gull' ? 'triangle' : 'sine';
          source.frequency.setValueAtTime(from, start);
          source.frequency.exponentialRampToValueAtTime(to, end);
          source.connect(gain);
        }
        source.onended = () => gain.disconnect();
        source.start(start);
        source.stop(end);
      }
    },
  };
}
