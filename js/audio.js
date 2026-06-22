/* ==========================================================================
   ZENORA AI - WEB AUDIO SYNTHESIS SYSTEM
   ========================================================================== */

class AudioEngine {
    constructor() {
        this.ctx = null;
        this.initialized = false;
        
        // Synth Nodes
        this.masterVolume = null;
        this.filterNode = null;
        this.oscillators = [];
        this.lfo = null;
        
        this.isMuted = true;
        this.audioToggleButton = document.getElementById('audio-toggle');
        this.visualizer = document.getElementById('sound-visualizer');
        
        this.bindEvents();
    }

    /* Initialize Web Audio context after user gesture */
    init() {
        if (this.initialized) return;

        // Check compatibility
        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        if (!AudioContextClass) return;

        this.ctx = new AudioContextClass();
        
        // 1. Setup Master Volume Gain Node
        this.masterVolume = this.ctx.createGain();
        this.masterVolume.gain.setValueAtTime(0, this.ctx.currentTime); // Start silent
        this.masterVolume.connect(this.ctx.destination);
        
        // 2. Setup Lowpass filter with spacey resonance
        this.filterNode = this.ctx.createBiquadFilter();
        this.filterNode.type = 'lowpass';
        this.filterNode.frequency.setValueAtTime(180, this.ctx.currentTime);
        this.filterNode.Q.setValueAtTime(4, this.ctx.currentTime);
        this.filterNode.connect(this.masterVolume);
        
        // 3. Create Ambient Pad Oscillators (Minor Chord Drone)
        // Base note: A1 (55Hz), Perfect 5th: E2 (82.4Hz), Octave A2 (110Hz), Minor 3rd: C3 (130.8Hz)
        const frequencies = [55.0, 82.41, 110.0, 130.81];
        frequencies.forEach((freq, idx) => {
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            
            osc.type = 'triangle'; // Soft harmonic structure
            osc.frequency.setValueAtTime(freq, this.ctx.currentTime);
            
            // Give slightly different volume and slow detune drift
            gain.gain.setValueAtTime(0.08 / frequencies.length, this.ctx.currentTime);
            osc.detune.setValueAtTime((Math.random() - 0.5) * 15, this.ctx.currentTime);
            
            osc.connect(gain);
            gain.connect(this.filterNode);
            
            osc.start(0);
            this.oscillators.push(osc);
            
            // Slow pitch drift LFO
            const driftLFO = this.ctx.createOscillator();
            const driftGain = this.ctx.createGain();
            driftLFO.type = 'sine';
            driftLFO.frequency.setValueAtTime(0.05 + idx * 0.02, this.ctx.currentTime);
            driftGain.gain.setValueAtTime(8, this.ctx.currentTime); // detune range
            
            driftLFO.connect(driftGain);
            driftGain.connect(osc.detune);
            driftLFO.start(0);
        });
        
        // 4. Modulate Filter Cutoff with LFO (Creates the 'breathing' machinery sound)
        this.lfo = this.ctx.createOscillator();
        const lfoGain = this.ctx.createGain();
        
        this.lfo.type = 'sine';
        this.lfo.frequency.setValueAtTime(0.12, this.ctx.currentTime); // Super slow cycle (8 seconds)
        lfoGain.gain.setValueAtTime(70, this.ctx.currentTime); // Modulate cutoff frequency by +- 70Hz
        
        this.lfo.connect(lfoGain);
        lfoGain.connect(this.filterNode.frequency);
        this.lfo.start(0);

        this.initialized = true;
    }

    bindEvents() {
        if (!this.audioToggleButton) return;

        this.audioToggleButton.addEventListener('click', () => {
            this.toggleMute();
        });
    }

    /* Unmute or mute the synthesized soundtrack */
    toggleMute() {
        if (!this.initialized) {
            this.init();
        }

        // Resume context if suspended
        if (this.ctx && this.ctx.state === 'suspended') {
            this.ctx.resume();
        }

        const now = this.ctx.currentTime;

        if (this.isMuted) {
            // Fade in master volume to prevent clipping clicks
            this.masterVolume.gain.cancelScheduledValues(now);
            this.masterVolume.gain.setValueAtTime(this.masterVolume.gain.value, now);
            this.masterVolume.gain.linearRampToValueAtTime(0.12, now + 1.5); // Target volume 12%
            
            this.isMuted = false;
            this.audioToggleButton.classList.add('playing');
            this.audioToggleButton.querySelector('.sound-text').textContent = 'AMBIENT ON';
        } else {
            // Fade out master volume
            this.masterVolume.gain.cancelScheduledValues(now);
            this.masterVolume.gain.setValueAtTime(this.masterVolume.gain.value, now);
            this.masterVolume.gain.linearRampToValueAtTime(0, now + 0.8);
            
            this.isMuted = true;
            this.audioToggleButton.classList.remove('playing');
            this.audioToggleButton.querySelector('.sound-text').textContent = 'AMBIENT OFF';
        }
        
        // Play click chime feedback
        this.playChime(440, 'triangle', 0.15);
    }

    /* Play a cinematic synth sweep during gate enter transition */
    playGateSweep() {
        if (!this.initialized) {
            this.init();
        }

        if (this.ctx && this.ctx.state === 'suspended') {
            this.ctx.resume();
        }

        const now = this.ctx.currentTime;
        
        // Temporarily bypass mute for the dramatic entry chime sweep
        const sweepOsc = this.ctx.createOscillator();
        const sweepFilter = this.ctx.createBiquadFilter();
        const sweepGain = this.ctx.createGain();
        
        sweepOsc.type = 'sawtooth';
        sweepOsc.frequency.setValueAtTime(110, now);
        // Exponential sweep from 110Hz to 660Hz
        sweepOsc.frequency.exponentialRampToValueAtTime(660, now + 1.2);
        
        sweepFilter.type = 'lowpass';
        sweepFilter.frequency.setValueAtTime(200, now);
        sweepFilter.frequency.exponentialRampToValueAtTime(2000, now + 0.8);
        sweepFilter.Q.setValueAtTime(5, now);
        
        sweepGain.gain.setValueAtTime(0, now);
        sweepGain.gain.linearRampToValueAtTime(0.2, now + 0.2);
        sweepGain.gain.exponentialRampToValueAtTime(0.0001, now + 1.8);
        
        sweepOsc.connect(sweepFilter);
        sweepFilter.connect(sweepGain);
        sweepGain.connect(this.ctx.destination);
        
        sweepOsc.start(now);
        sweepOsc.stop(now + 1.9);
    }

    /* High-pitch glass haptic feedback chime */
    playChime(frequency = 980, type = 'sine', duration = 0.5) {
        if (!this.initialized || this.isMuted) return;
        if (!this.ctx) return;
        
        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        const filter = this.ctx.createBiquadFilter();
        
        osc.type = type;
        osc.frequency.setValueAtTime(frequency, now);
        
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(frequency * 1.5, now);
        
        gain.gain.setValueAtTime(0, now);
        gain.gain.linearRampToValueAtTime(0.06, now + 0.02); // Fast attack
        gain.gain.exponentialRampToValueAtTime(0.0001, now + duration); // Long exponential fade
        
        osc.connect(filter);
        filter.connect(gain);
        gain.connect(this.ctx.destination);
        
        osc.start(now);
        osc.stop(now + duration + 0.1);
    }
}

// Instantiate globally so components can access hovers
window.addEventListener('DOMContentLoaded', () => {
    window.audioEngine = new AudioEngine();
});
