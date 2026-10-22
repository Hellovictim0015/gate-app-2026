// EC · Communications and Electromagnetics: lessons and practice MCQs (original content).
// Keyed by subject, then topic, exactly as in db/data/gate2027-syllabus.json.
import type { TopicContent } from "./types";

export const EC_COMMS: Record<string, Record<string, TopicContent>> = {
  "Random Processes": {
    "Autocorrelation and power spectral density": {
      lesson: [
        { id: "wss", type: "text", heading: "Wide-sense stationary processes", body: "A WSS process has constant mean and an autocorrelation R(τ) = E[X(t)X(t + τ)] that depends only on τ. R(τ) is even, |R(τ)| ≤ R(0), and R(0) is the average power." },
        { id: "wk", type: "formula", label: "Wiener–Khinchin", expression: "S(f) = ∫ R(τ) e^(−j2πfτ) dτ;  power = R(0) = ∫ S(f) df", note: "S(f) is real, even and never negative." },
        { id: "pairs", type: "table", caption: "Useful pairs", headers: ["R(τ)", "S"], rows: [["e^(−a|τ|)", "2a/(a² + ω²)"], ["(A²/2) cos ω₀τ (random-phase sinusoid)", "Impulses at ±ω₀"], ["(N₀/2) δ(τ)", "N₀/2 (white)"]] },
      ],
      mcqs: [
        ["EASY", "The average power of a WSS process is", ["R(0)", "R(∞)", "S(0)", "the mean"], "A", "E[X²].", "Autocorrelation"],
        ["EASY", "Autocorrelation and power spectral density form", ["a Fourier transform pair", "a Laplace pair only", "a derivative pair", "no relation"], "A", "Wiener–Khinchin.", "PSD"],
        ["MEDIUM", "R(τ) = 10 e^(−|τ|) describes a process of average power", ["10", "5", "20", "1"], "A", "R(0).", "Power"],
        ["MEDIUM", "X(t) = 4 cos(ω₀t + θ) with θ uniform on [0, 2π] has R(τ) =", ["8 cos ω₀τ", "16 cos ω₀τ", "4 cos ω₀τ", "2 cos ω₀τ"], "A", "(A²/2) cos ω₀τ.", "Random-phase sinusoid"],
        ["HARD", "R(τ) = e^(−2|τ|) has S(ω) at ω = 0 equal to", ["1", "2", "4", "0.5"], "A", "4/(4 + ω²).", "PSD"],
        ["HARD", "Which cannot be the autocorrelation of a WSS process?", ["τ e^(−|τ|)", "e^(−τ²)", "cos τ", "1/(1 + τ²)"], "A", "It is odd; R must be even.", "Properties"],
      ],
    },
    "White noise and filtering of random signals": {
      lesson: [
        { id: "white", type: "formula", label: "White noise", expression: "S(f) = N₀/2 for all f;  R(τ) = (N₀/2) δ(τ)" },
        { id: "lti", type: "formula", label: "Through an LTI system", expression: "S_Y(f) = |H(f)|² S_X(f);  mean_Y = mean_X × H(0)" },
        { id: "rc", type: "text", heading: "Examples", body: "An ideal low-pass filter of bandwidth B passes noise power (N₀/2)(2B) = N₀B. An RC low-pass passes N₀/(4RC); its noise-equivalent bandwidth is 1/(4RC). Gaussian noise stays Gaussian after a linear filter." },
      ],
      mcqs: [
        ["EASY", "The autocorrelation of white noise is", ["an impulse (N₀/2)δ(τ)", "a constant", "a sinc", "zero everywhere"], "A", "Uncorrelated at any two instants.", "White noise"],
        ["EASY", "Passing a random process through H(f) gives an output PSD of", ["|H(f)|² S_X(f)", "H(f) S_X(f)", "|H(f)| S_X(f)", "S_X(f)/|H(f)|²"], "A", "Power scales with |H|².", "Filtering"],
        ["MEDIUM", "White noise with N₀/2 = 10⁻⁶ W/Hz through an ideal 10 kHz low-pass filter gives a noise power of", ["0.02 W", "0.01 W", "0.04 W", "2 × 10⁻⁶ W"], "A", "10⁻⁶ × 2 × 10⁴.", "Filtering"],
        ["MEDIUM", "An input with mean 2 passes through a filter with H(0) = 3. The output mean is", ["6", "2", "18", "1.5"], "A", "Mean × H(0).", "Mean"],
        ["HARD", "White noise with N₀/2 = 10⁻⁶ W/Hz passes an RC low-pass with R = 1 kΩ and C = 1 µF. The output noise power is", ["5 × 10⁻⁴ W", "10⁻³ W", "2.5 × 10⁻⁴ W", "10⁻⁶ W"], "A", "N₀/(4RC).", "RC filter"],
        ["HARD", "The noise-equivalent bandwidth of that RC filter is", ["250 Hz", "159 Hz", "1000 Hz", "500 Hz"], "A", "1/(4RC).", "Noise bandwidth"],
      ],
    },
  },

  "Analog Communication": {
    "Amplitude modulation and demodulation": {
      lesson: [
        { id: "am", type: "formula", label: "Conventional AM", expression: "s(t) = A_c [1 + µ m(t)] cos ω_c t;  P_t = P_c (1 + µ²/2);  η = µ²/(2 + µ²)" },
        { id: "mu", type: "formula", label: "Modulation index from the envelope", expression: "µ = (A_max − A_min)/(A_max + A_min)" },
        { id: "var", type: "table", caption: "Variants", headers: ["Type", "Bandwidth", "Detection"], rows: [["AM (DSB-FC)", "2W", "Envelope (µ ≤ 1)"], ["DSB-SC", "2W", "Coherent"], ["SSB", "W", "Coherent"], ["VSB", "Slightly over W", "Coherent; used for TV"]] },
      ],
      mcqs: [
        ["EASY", "AM with a 5 kHz message needs a bandwidth of", ["10 kHz", "5 kHz", "20 kHz", "2.5 kHz"], "A", "Two sidebands.", "Bandwidth"],
        ["EASY", "Envelope detection of AM works only if", ["µ ≤ 1", "µ > 1", "the carrier is suppressed", "SSB is used"], "A", "Otherwise the envelope folds.", "Detection"],
        ["MEDIUM", "P_c = 100 W and µ = 0.5 give a total AM power of", ["112.5 W", "125 W", "150 W", "105 W"], "A", "100(1 + 0.125).", "Power"],
        ["MEDIUM", "The highest possible power efficiency of conventional AM (single tone) is", ["33.3%", "50%", "100%", "25%"], "A", "µ = 1: 1/3.", "Efficiency"],
        ["HARD", "An AM transmitter radiates 1200 W with a 1000 W carrier. µ is about", ["0.632", "0.4", "0.2", "0.894"], "A", "µ²/2 = 0.2.", "Power"],
        ["HARD", "An AM envelope swings between 5 V and 15 V. µ is", ["0.5", "0.33", "0.67", "2"], "A", "(15 − 5)/(15 + 5).", "Modulation index"],
      ],
    },
    "Angle modulation and demodulation": {
      lesson: [
        { id: "fm", type: "formula", label: "FM", expression: "β = Δf/f_m;  Δf = k_f A_m;  Carson bandwidth ≈ 2(Δf + f_m) = 2(β + 1) f_m" },
        { id: "pm", type: "text", heading: "PM vs FM", body: "In PM the phase deviation k_p A_m is fixed, so the frequency deviation grows with f_m; in FM the frequency deviation is fixed. Narrowband FM (β ≪ 1) needs about 2f_m." },
        { id: "bessel", type: "text", heading: "Spectrum and power", body: "Sideband amplitudes follow Bessel functions Jₙ(β); the carrier vanishes at β ≈ 2.405. Total power stays A_c²/2 whatever the modulation. Demodulators: discriminators and PLLs; pre-emphasis improves high-frequency SNR." },
      ],
      mcqs: [
        ["EASY", "The total power of an FM signal", ["doesn't depend on the modulation", "rises with β", "falls with β", "is zero"], "A", "Constant envelope.", "Power"],
        ["EASY", "Carson's rule gives an FM bandwidth of", ["2(Δf + f_m)", "2f_m", "Δf + f_m", "2Δf"], "A", "About 98% of the power.", "Bandwidth"],
        ["MEDIUM", "Δf = 75 kHz and f_m = 15 kHz need a Carson bandwidth of", ["180 kHz", "150 kHz", "90 kHz", "30 kHz"], "A", "2(75 + 15).", "Bandwidth"],
        ["MEDIUM", "The FM carrier component first disappears at β of about", ["2.405", "1", "3.83", "5.52"], "A", "First zero of J₀.", "Bessel"],
        ["HARD", "k_f = 10 kHz/V and m(t) = 2 cos(2π × 1000t) give a Carson bandwidth of", ["42 kHz", "22 kHz", "40 kHz", "21 kHz"], "A", "Δf = 20 kHz, f_m = 1 kHz.", "Bandwidth"],
        ["HARD", "In PM, doubling the modulating frequency (same amplitude) makes the peak frequency deviation", ["double", "half", "unchanged", "four times"], "A", "Δf = k_p A_m f_m.", "PM vs FM"],
      ],
    },
    "Superheterodyne receivers": {
      lesson: [
        { id: "idea", type: "text", heading: "Principle", body: "A mixer shifts every station to one fixed intermediate frequency where most of the gain and selectivity are provided. Standard IFs: 455 kHz (AM broadcast) and 10.7 MHz (FM broadcast)." },
        { id: "f", type: "formula", label: "High-side local oscillator", expression: "f_LO = f_RF + f_IF;  image f_image = f_RF + 2 f_IF" },
        { id: "img", type: "text", heading: "Image rejection", body: "The image also mixes down to the IF, so the RF stage must filter it out before the mixer. A higher IF moves the image further away." },
      ],
      mcqs: [
        ["EASY", "The standard IF of an AM broadcast receiver is", ["455 kHz", "10.7 MHz", "1 MHz", "45 MHz"], "A", "Standard value.", "IF"],
        ["EASY", "With a high-side LO, the image frequency is", ["f_RF + 2f_IF", "f_RF − f_IF", "f_RF + f_IF", "2f_RF"], "A", "Also lands on the IF.", "Image"],
        ["MEDIUM", "Tuned to 1000 kHz with a 455 kHz IF, the image is at", ["1910 kHz", "1455 kHz", "545 kHz", "2000 kHz"], "A", "1000 + 910.", "Image"],
        ["MEDIUM", "The local oscillator for that station runs at", ["1455 kHz", "545 kHz", "1910 kHz", "455 kHz"], "A", "f_RF + f_IF.", "LO"],
        ["HARD", "An FM receiver at 100 MHz with a 10.7 MHz IF has its image at", ["121.4 MHz", "110.7 MHz", "89.3 MHz", "78.6 MHz"], "A", "100 + 21.4.", "Image"],
        ["HARD", "Covering 550–1650 kHz with a high-side LO (IF 455 kHz) and a tuning capacitor, the capacitance ratio needed is about", ["4.39", "9", "2.09", "3"], "A", "(2105/1005)².", "Tracking"],
      ],
    },
  },

  "Information Theory": {
    "Entropy and source coding": {
      lesson: [
        { id: "h", type: "formula", label: "Entropy", expression: "H = −Σ pᵢ log₂ pᵢ bits/symbol;  maximum log₂ M for M equally likely symbols" },
        { id: "sct", type: "text", heading: "Source coding theorem", body: "The average codeword length of a uniquely decodable code satisfies L ≥ H, and L can be brought arbitrarily close to H. Huffman coding gives the optimal prefix code; efficiency = H/L." },
        { id: "ex", type: "example", title: "Worked example", question: "Probabilities 0.5, 0.25, 0.125, 0.125.", steps: ["H = 0.5 + 0.5 + 0.375 + 0.375 = 1.75 bits.", "Huffman lengths 1, 2, 3, 3 → L = 1.75."], answer: "100% efficient" },
      ],
      mcqs: [
        ["EASY", "The entropy of M equally likely symbols is", ["log₂ M bits", "M bits", "1 bit", "M/2 bits"], "A", "Maximum uncertainty.", "Entropy"],
        ["EASY", "The source coding theorem says the average code length is", ["at least the entropy", "at most the entropy", "always equal to the entropy", "unrelated to entropy"], "A", "L ≥ H.", "Source coding"],
        ["MEDIUM", "A binary source with p = 0.5 has entropy", ["1 bit", "0.5 bit", "2 bits", "0 bits"], "A", "Maximum for two symbols.", "Entropy"],
        ["MEDIUM", "Probabilities 0.5, 0.25, 0.125 and 0.125 give an entropy of", ["1.75 bits", "2 bits", "1.5 bits", "1.875 bits"], "A", "Σ p log₂(1/p).", "Entropy"],
        ["HARD", "Probabilities 0.4, 0.3, 0.2 and 0.1 Huffman-code to an average length of", ["1.9 bits", "1.85 bits", "2 bits", "1.7 bits"], "A", "Lengths 1, 2, 3, 3.", "Huffman"],
        ["HARD", "A binary source with p = 0.1 has entropy of about", ["0.469 bit", "0.1 bit", "0.9 bit", "0.332 bit"], "A", "−0.1 log 0.1 − 0.9 log 0.9.", "Entropy"],
      ],
    },
    "Mutual information and channel capacity": {
      lesson: [
        { id: "mi", type: "formula", label: "Mutual information", expression: "I(X; Y) = H(X) − H(X | Y) = H(Y) − H(Y | X)" },
        { id: "bsc", type: "formula", label: "Binary symmetric channel", expression: "C = 1 − H(p) bits per use" },
        { id: "sh", type: "formula", label: "Shannon–Hartley", expression: "C = B log₂(1 + S/N);  as B → ∞, C → 1.44 S/N₀", note: "Reliable communication needs E_b/N₀ above −1.6 dB." },
      ],
      mcqs: [
        ["EASY", "A binary symmetric channel with crossover probability 0 has capacity", ["1 bit per use", "0", "0.5 bit per use", "2 bits per use"], "A", "Noiseless.", "BSC"],
        ["EASY", "The Shannon–Hartley capacity is", ["B log₂(1 + S/N)", "2B log₂ M", "B(1 + S/N)", "log₂(B S/N)"], "A", "AWGN channel.", "Capacity"],
        ["MEDIUM", "B = 3 kHz and S/N = 1023 give a capacity of", ["30 kbps", "3 kbps", "10 kbps", "60 kbps"], "A", "3000 × 10.", "Capacity"],
        ["MEDIUM", "A BSC with p = 0.11 has capacity of about", ["0.5 bit per use", "0.89 bit per use", "0.11 bit per use", "0.25 bit per use"], "A", "H(0.11) ≈ 0.5.", "BSC"],
        ["HARD", "B = 1 MHz with 30 dB SNR gives a capacity of about", ["9.97 Mbps", "30 Mbps", "3 Mbps", "1 Mbps"], "A", "10⁶ log₂ 1001.", "Capacity"],
        ["HARD", "With unlimited bandwidth and S/N₀ = 1000 Hz, capacity approaches about", ["1443 bps", "1000 bps", "693 bps", "infinity"], "A", "1.44 S/N₀.", "Infinite bandwidth"],
      ],
    },
  },

  "Digital Communication": {
    "PCM and DPCM": {
      lesson: [
        { id: "pcm", type: "formula", label: "PCM", expression: "levels L = 2ⁿ;  bit rate = n f_s;  SQNR ≈ 6.02n + 1.76 dB (full-scale sine)" },
        { id: "dpcm", type: "text", heading: "DPCM and delta modulation", body: "DPCM quantises the difference between a sample and its prediction, so fewer bits give the same quality. Delta modulation uses one bit with step Δ; it avoids slope overload only if Δ f_s ≥ the signal's maximum slope (for A sin 2πf_m t: 2πf_m A), and suffers granular noise when Δ is too large." },
        { id: "ex", type: "example", title: "Worked example", question: "Telephone speech: 8 kHz sampling, 8 bits.", steps: ["8 × 8000."], answer: "64 kbps" },
      ],
      mcqs: [
        ["EASY", "Each extra bit in PCM raises SQNR by about", ["6 dB", "3 dB", "10 dB", "1 dB"], "A", "Levels double.", "SQNR"],
        ["EASY", "DPCM transmits", ["the difference between a sample and its prediction", "every sample in full", "only the sign of the signal", "the signal spectrum"], "A", "Smaller range to quantise.", "DPCM"],
        ["MEDIUM", "Speech sampled at 8 kHz with 8 bits needs", ["64 kbps", "8 kbps", "128 kbps", "32 kbps"], "A", "8 × 8000.", "Bit rate"],
        ["MEDIUM", "An 8-bit quantiser has how many levels?", ["256", "8", "128", "512"], "A", "2⁸.", "Levels"],
        ["HARD", "A 10-bit PCM system has a full-scale sine SQNR of about", ["62 dB", "60 dB", "70 dB", "52 dB"], "A", "6.02 × 10 + 1.76.", "SQNR"],
        ["HARD", "Delta modulation with Δ = 0.1 V and f_s = 64 kHz avoids slope overload for a 1 kHz sine of amplitude up to about", ["1.02 V", "0.1 V", "6.4 V", "0.51 V"], "A", "Δ f_s/(2π × 1000).", "Slope overload"],
      ],
    },
    "Digital modulation: ASK, PSK, FSK, QAM": {
      lesson: [
        { id: "schemes", type: "table", caption: "Schemes", headers: ["Scheme", "Bits per symbol", "Note"], rows: [["ASK / OOK", "1", "Simple; noise-sensitive"], ["BPSK", "1", "Antipodal; best binary BER"], ["QPSK", "2", "Same BER per bit as BPSK, half the bandwidth"], ["BFSK", "1", "Coherent orthogonal spacing 1/(2T_b)"], ["M-QAM", "log₂ M", "Amplitude and phase; not constant envelope"]] },
        { id: "bw", type: "formula", label: "Bandwidth", expression: "rectangular pulses (null to null): BPSK 2R_b, QPSK R_b;  raised cosine: B = R_s (1 + α)" },
      ],
      mcqs: [
        ["EASY", "QPSK carries how many bits per symbol?", ["2", "1", "4", "3"], "A", "Four phases.", "QPSK"],
        ["EASY", "Which scheme does not have a constant envelope?", ["16-QAM", "BPSK", "QPSK", "BFSK"], "A", "Amplitude varies.", "Envelope"],
        ["MEDIUM", "16-QAM at 4000 symbols/s carries", ["16 kbps", "4 kbps", "64 kbps", "8 kbps"], "A", "4 bits per symbol.", "QAM"],
        ["MEDIUM", "Coherent BFSK at 10 kbps needs a minimum tone spacing of", ["5 kHz", "10 kHz", "20 kHz", "2.5 kHz"], "A", "1/(2T_b).", "FSK"],
        ["HARD", "At 1 Mbps with rectangular pulses, QPSK's null-to-null bandwidth is", ["1 MHz", "2 MHz", "0.5 MHz", "4 MHz"], "A", "Symbol rate 0.5 Msym/s, bandwidth 2R_s.", "Bandwidth"],
        ["HARD", "64-QAM in a 1 MHz channel with raised-cosine roll-off 0.25 carries up to", ["4.8 Mbps", "6 Mbps", "8 Mbps", "3.2 Mbps"], "A", "R_s = 0.8 Msym/s × 6 bits.", "QAM"],
      ],
    },
    "Bandwidth and inter-symbol interference": {
      lesson: [
        { id: "nyq", type: "text", heading: "Nyquist criterion", body: "Pulses cause no ISI if p(nT_s) = 0 for every n ≠ 0. A channel of bandwidth B can carry at most 2B symbols per second without ISI (sinc pulses)." },
        { id: "rc", type: "formula", label: "Raised-cosine pulses", expression: "B = (R_s/2)(1 + α),  0 ≤ α ≤ 1" },
        { id: "eye", type: "text", heading: "Eye diagram", body: "Overlaid symbol traces: the eye opening shows the noise margin, its width the timing tolerance; ISI closes it. Equalisers undo channel distortion." },
      ],
      mcqs: [
        ["EASY", "A channel of bandwidth B can carry at most how many symbols per second without ISI?", ["2B", "B", "B/2", "4B"], "A", "Nyquist rate.", "Nyquist"],
        ["EASY", "An eye diagram shows", ["ISI and noise margin", "the carrier frequency", "the code rate", "the antenna gain"], "A", "Eye opening.", "Eye diagram"],
        ["MEDIUM", "Raised-cosine pulses with α = 0.5 at 4800 baud need a bandwidth of", ["3600 Hz", "2400 Hz", "4800 Hz", "7200 Hz"], "A", "2400 × 1.5.", "Raised cosine"],
        ["MEDIUM", "A 3 kHz channel with α = 0.5 carries binary data at up to", ["4000 bps", "6000 bps", "3000 bps", "2000 bps"], "A", "2 × 3000/1.5.", "Raised cosine"],
        ["HARD", "The same 3 kHz channel with 8-level signalling and α = 0 carries up to", ["18 kbps", "6 kbps", "24 kbps", "9 kbps"], "A", "6000 symbols/s × 3 bits.", "Multilevel"],
        ["HARD", "Zero ISI requires the received pulse p(t) to satisfy", ["p(nT_s) = 0 for n ≠ 0", "p(t) = 0 for t < 0", "p(t) constant", "P(f) = 0 at f = 0"], "A", "Nyquist's first criterion.", "Nyquist"],
      ],
    },
    "MAP and ML detection; matched filter": {
      lesson: [
        { id: "rules", type: "text", heading: "Decision rules", body: "MAP picks the symbol with the largest posterior P(s | r); ML picks the largest likelihood p(r | s). With equal priors they agree; for ±A in Gaussian noise the ML threshold is 0." },
        { id: "thr", type: "formula", label: "MAP threshold for ±A, noise variance σ²", expression: "γ = (σ² / 2A) ln(P(−A)/P(+A))" },
        { id: "mf", type: "formula", label: "Matched filter", expression: "h(t) = s(T − t);  peak output SNR = 2E/N₀ at t = T" },
      ],
      mcqs: [
        ["EASY", "With equally likely symbols, MAP detection is the same as", ["ML detection", "minimum-distance in frequency", "envelope detection", "threshold at the peak"], "A", "Priors cancel.", "MAP vs ML"],
        ["EASY", "A filter matched to s(t) on [0, T] has impulse response", ["s(T − t)", "s(t)", "s(−t − T)", "1/s(t)"], "A", "Time-reversed and delayed.", "Matched filter"],
        ["MEDIUM", "A matched filter for a pulse with E/N₀ = 5 gives a peak SNR of", ["10", "5", "25", "2.5"], "A", "2E/N₀.", "Matched filter"],
        ["MEDIUM", "Equally likely ±1 V signals in Gaussian noise have an ML threshold of", ["0 V", "0.5 V", "1 V", "−0.5 V"], "A", "Midpoint.", "ML"],
        ["HARD", "±1 V signals with σ² = 0.5, P(+1) = 0.8 and P(−1) = 0.2 have a MAP threshold of about", ["−0.347 V", "0.347 V", "0", "−0.693 V"], "A", "(0.5/2) ln 0.25.", "MAP"],
        ["HARD", "A rectangular pulse of amplitude A on [0, T] through its matched filter peaks at", ["t = T", "t = 0", "t = T/2", "t = 2T"], "A", "Full overlap.", "Matched filter"],
      ],
    },
    "SNR and bit error rate": {
      lesson: [
        { id: "ber", type: "table", caption: "BER in AWGN", headers: ["Scheme", "P_b"], rows: [["BPSK, QPSK (per bit)", "Q(√(2E_b/N₀))"], ["Coherent BFSK", "Q(√(E_b/N₀)) — 3 dB worse"], ["DPSK", "½ e^(−E_b/N₀)"], ["Non-coherent BFSK", "½ e^(−E_b/2N₀)"]] },
        { id: "ebno", type: "formula", label: "From SNR", expression: "E_b/N₀ = (S/N)(B/R_b)" },
        { id: "q", type: "callout", variant: "note", body: "Useful values: Q(1) ≈ 0.159, Q(2) ≈ 0.0228, Q(3) ≈ 1.35 × 10⁻³, Q(4) ≈ 3.2 × 10⁻⁵." },
      ],
      mcqs: [
        ["EASY", "The BER of BPSK in AWGN is", ["Q(√(2E_b/N₀))", "Q(√(E_b/N₀))", "½ e^(−E_b/N₀)", "e^(−E_b/N₀)"], "A", "Antipodal signals.", "BPSK"],
        ["EASY", "Coherent BFSK needs how much more E_b/N₀ than BPSK for the same BER?", ["3 dB", "6 dB", "1 dB", "0 dB"], "A", "Orthogonal vs antipodal.", "Comparison"],
        ["MEDIUM", "DPSK at E_b/N₀ = 5 has a BER of about", ["3.4 × 10⁻³", "6.7 × 10⁻³", "10⁻⁵", "0.04"], "A", "½ e⁻⁵.", "DPSK"],
        ["MEDIUM", "BPSK at E_b/N₀ = 4.5 has a BER of about", ["1.35 × 10⁻³", "0.0228", "3.2 × 10⁻⁵", "0.159"], "A", "Q(3).", "BPSK"],
        ["HARD", "Non-coherent BFSK at E_b/N₀ = 10 has a BER of about", ["3.4 × 10⁻³", "2.3 × 10⁻⁵", "0.0228", "1.35 × 10⁻³"], "A", "½ e⁻⁵.", "Non-coherent FSK"],
        ["HARD", "SNR is 10 dB in a 1 MHz bandwidth at 2 Mbps. E_b/N₀ is about", ["7 dB", "10 dB", "13 dB", "3 dB"], "A", "10 × 0.5 = 5.", "E_b/N₀"],
      ],
    },
    "Error correction: Hamming codes and CRC": {
      lesson: [
        { id: "dmin", type: "formula", label: "Minimum distance", expression: "detects d_min − 1 errors;  corrects ⌊(d_min − 1)/2⌋" },
        { id: "ham", type: "text", heading: "Hamming codes", body: "(n, k) = (2ᵐ − 1, 2ᵐ − 1 − m) with d_min = 3, so they correct one error. If the parity-check matrix's columns are the binary numbers 1 to n, the syndrome spells the position of a single error." },
        { id: "crc", type: "text", heading: "CRC", body: "A CRC with an r-bit check (degree-r generator) detects all single errors, all odd numbers of errors (with an x + 1 factor) and every burst of length up to r." },
      ],
      mcqs: [
        ["EASY", "The (7, 4) Hamming code has a rate of", ["4/7", "3/7", "7/4", "1/2"], "A", "k/n.", "Code rate"],
        ["EASY", "Hamming codes have d_min = 3, so they correct", ["1 error", "2 errors", "3 errors", "no errors"], "A", "⌊(3 − 1)/2⌋.", "Hamming"],
        ["MEDIUM", "A Hamming code with 4 parity bits is", ["(15, 11)", "(16, 12)", "(7, 4)", "(31, 26)"], "A", "n = 2⁴ − 1.", "Hamming"],
        ["MEDIUM", "A code with d_min = 5 can correct", ["2 errors", "4 errors", "5 errors", "1 error"], "A", "And detect 4.", "Minimum distance"],
        ["HARD", "In a (7, 4) Hamming code whose H columns are 1 to 7 in binary, syndrome 101 means an error in bit", ["5", "3", "6", "1"], "A", "101₂ = 5.", "Syndrome"],
        ["HARD", "A CRC with a degree-16 generator detects every burst error of length up to", ["16 bits", "8 bits", "32 bits", "15 bits"], "A", "Shorter than the check.", "CRC"],
      ],
    },
  },

  "Maxwell's Equations": {
    "Differential and integral forms": {
      lesson: [
        { id: "eqs", type: "table", caption: "Maxwell's equations", headers: ["Law", "Differential", "Integral"], rows: [["Gauss", "∇·D = ρᵥ", "∮ D·dS = Q"], ["No monopoles", "∇·B = 0", "∮ B·dS = 0"], ["Faraday", "∇×E = −∂B/∂t", "∮ E·dl = −dΦ/dt"], ["Ampère–Maxwell", "∇×H = J + ∂D/∂t", "∮ H·dl = I + d/dt ∫ D·dS"]] },
        { id: "disp", type: "text", heading: "Displacement current", body: "∂D/∂t keeps Ampère's law consistent with charge conservation (∇·J = −∂ρ/∂t), e.g. current 'through' a capacitor gap. The ratio σ/(ωε) of conduction to displacement current decides whether a medium is a good conductor (≫ 1) or a good dielectric (≪ 1)." },
      ],
      mcqs: [
        ["EASY", "∇·B = 0 expresses that", ["there are no magnetic monopoles", "charge is conserved", "fields are static", "E is curl-free"], "A", "Field lines close.", "Gauss's law for B"],
        ["EASY", "Maxwell's displacement current term was added to", ["Ampère's law", "Faraday's law", "Gauss's law", "Coulomb's law"], "A", "∂D/∂t.", "Displacement current"],
        ["MEDIUM", "E = 100 sin(10⁹ t) V/m in free space has a displacement current density amplitude of about", ["0.885 A/m²", "8.85 A/m²", "0.0885 A/m²", "100 A/m²"], "A", "ε₀ × 100 × 10⁹.", "Displacement current"],
        ["MEDIUM", "Seawater (σ = 4 S/m, εᵣ = 81) at 1 MHz has σ/(ωε) of about", ["888", "0.89", "8.9", "88 800"], "A", "A good conductor.", "Media"],
        ["HARD", "A capacitor (0.01 m², 1 mm air gap) has V = 10 sin(1000t). The displacement current amplitude is about", ["0.885 µA", "8.85 µA", "88.5 nA", "0.885 mA"], "A", "C × 10 × 1000 with C = 88.5 pF.", "Displacement current"],
        ["HARD", "A plane wave has E = E₀ cos(ωt − βz) aₓ. Its magnetic field points along", ["+a_y", "−a_y", "+a_z", "+aₓ"], "A", "E × H must point along +z.", "Faraday's law"],
      ],
    },
    "Boundary conditions": {
      lesson: [
        { id: "bc", type: "table", caption: "Interface conditions", headers: ["Component", "Condition"], rows: [["Tangential E", "Continuous"], ["Normal D", "Jumps by ρ_s (continuous if no surface charge)"], ["Tangential H", "Jumps by J_s"], ["Normal B", "Continuous"]] },
        { id: "pec", type: "text", heading: "Perfect conductor", body: "Inside, E = 0, so at the surface tangential E = 0 and normal B = 0; the normal D equals the surface charge density." },
        { id: "refr", type: "formula", label: "Field-line refraction (charge-free dielectric boundary)", expression: "tan θ₁ / tan θ₂ = ε₁ / ε₂  (θ from the normal)" },
      ],
      mcqs: [
        ["EASY", "At the surface of a perfect conductor, the tangential E is", ["zero", "maximum", "equal to the normal E", "undefined"], "A", "E = 0 inside.", "PEC"],
        ["EASY", "The normal component of B across any boundary is", ["continuous", "zero", "discontinuous by J_s", "doubled"], "A", "∇·B = 0.", "Normal B"],
        ["MEDIUM", "E₁ = 3aₓ + 4a_z in εᵣ = 2 meets the plane z = 0 and a medium with εᵣ = 4 (no surface charge). E₂ is", ["3aₓ + 2a_z", "3aₓ + 8a_z", "1.5aₓ + 2a_z", "3aₓ + 4a_z"], "A", "Tangential same; ε₁E₁z = ε₂E₂z.", "Dielectric boundary"],
        ["MEDIUM", "Just outside a conductor, D is normal with 5 nC/m². The surface charge density is", ["5 nC/m²", "0", "10 nC/m²", "2.5 nC/m²"], "A", "D_n = ρ_s.", "Conductor"],
        ["HARD", "E meets a boundary from εᵣ = 1 at 45° to the normal and enters εᵣ = 3. Its angle to the normal becomes about", ["71.6°", "18.4°", "60°", "45°"], "A", "tan θ₂ = 3.", "Refraction"],
        ["HARD", "Across a sheet carrying surface current J_s, the tangential H changes by", ["|J_s|", "zero", "2|J_s|", "|J_s|/2"], "A", "n × (H₁ − H₂) = J_s.", "Tangential H"],
      ],
    },
    "Wave equation and Poynting vector": {
      lesson: [
        { id: "wave", type: "formula", label: "Wave equation (lossless, source-free)", expression: "∇²E = µε ∂²E/∂t²;  v = 1/√(µε);  η = √(µ/ε) (η₀ ≈ 377 Ω)" },
        { id: "poynt", type: "formula", label: "Poynting vector", expression: "S = E × H;  plane-wave average power density = E₀²/(2η)" },
        { id: "ex", type: "example", title: "Worked example", question: "An isotropic 1 kW source; field 1 km away?", steps: ["S = 1000/(4π × 10⁶) ≈ 7.96 × 10⁻⁵ W/m².", "E₀ = √(2ηS)."], answer: "≈ 0.245 V/m" },
      ],
      mcqs: [
        ["EASY", "A wave in a medium with εᵣ = 4 and µᵣ = 1 travels at", ["1.5 × 10⁸ m/s", "3 × 10⁸ m/s", "0.75 × 10⁸ m/s", "6 × 10⁸ m/s"], "A", "c/√4.", "Velocity"],
        ["EASY", "The Poynting vector is", ["E × H", "E · H", "D × B", "E/H"], "A", "Power flow density.", "Poynting"],
        ["MEDIUM", "A plane wave with E₀ = 377 V/m in free space carries an average power density of about", ["188.5 W/m²", "377 W/m²", "1 W/m²", "754 W/m²"], "A", "E₀²/(2η₀).", "Power density"],
        ["MEDIUM", "A lossless medium with εᵣ = 4 and µᵣ = 1 has an intrinsic impedance of about", ["188.5 Ω", "377 Ω", "94 Ω", "754 Ω"], "A", "377/2.", "Impedance"],
        ["HARD", "An isotropic 1 kW source gives a peak field 1 km away of about", ["0.245 V/m", "0.173 V/m", "2.45 V/m", "0.0796 V/m"], "A", "√(2 × 377 × 7.96 × 10⁻⁵).", "Power density"],
        ["HARD", "A free-space wave with E₀ = 10 V/m has H₀ of about", ["26.5 mA/m", "37.7 mA/m", "2.65 A/m", "10 mA/m"], "A", "10/377.", "Impedance"],
      ],
    },
  },

  "Plane Waves": {
    "Reflection and refraction": {
      lesson: [
        { id: "gamma", type: "formula", label: "Normal incidence", expression: "Γ = (η₂ − η₁)/(η₂ + η₁);  τ = 1 + Γ;  SWR = (1 + |Γ|)/(1 − |Γ|)" },
        { id: "snell", type: "formula", label: "Oblique incidence", expression: "n₁ sin θ₁ = n₂ sin θ₂;  critical angle sin θ_c = n₂/n₁;  Brewster tan θ_B = n₂/n₁" },
        { id: "note", type: "text", heading: "Special cases", body: "A perfect conductor gives Γ = −1 (standing wave). At the Brewster angle, a wave polarised parallel to the plane of incidence is not reflected at all." },
      ],
      mcqs: [
        ["EASY", "At normal incidence on a perfect conductor, Γ is", ["−1", "0", "1", "0.5"], "A", "Total reflection, E null at the surface.", "Reflection"],
        ["EASY", "At the Brewster angle,", ["parallel-polarised waves aren't reflected", "all waves are reflected", "perpendicular waves aren't reflected", "nothing is transmitted"], "A", "Polarising angle.", "Brewster"],
        ["MEDIUM", "A wave from air hits a lossless dielectric with εᵣ = 4 normally. The fraction of power reflected is about", ["11.1%", "33.3%", "25%", "50%"], "A", "|Γ| = 1/3.", "Reflection"],
        ["MEDIUM", "|Γ| = 1/3 gives an SWR of", ["2", "1.33", "3", "4"], "A", "(4/3)/(2/3).", "SWR"],
        ["HARD", "Light goes from glass (n = 1.5) to air. The critical angle is about", ["41.8°", "48.2°", "33.7°", "56.3°"], "A", "sin⁻¹(1/1.5).", "Critical angle"],
        ["HARD", "The Brewster angle from air into εᵣ = 3 is", ["60°", "30°", "71.6°", "45°"], "A", "tan⁻¹√3.", "Brewster"],
      ],
    },
    Polarization: {
      lesson: [
        { id: "types", type: "table", caption: "E = Eₓ cos(ωt − kz) aₓ + E_y cos(ωt − kz + φ) a_y", headers: ["Polarisation", "Condition"], rows: [["Linear", "φ = 0 or 180° (or one component zero)"], ["Circular", "Eₓ = E_y and φ = ±90°"], ["Elliptical", "Anything else"]] },
        { id: "ar", type: "text", heading: "Axial ratio", body: "For φ = ±90°, the axial ratio is the larger amplitude over the smaller (1 for circular)." },
        { id: "plf", type: "formula", label: "Polarisation loss factor", expression: "PLF = cos² ψ (ψ = angle between linear polarisations)", note: "A circularly polarised wave on a linear antenna loses half its power (3 dB)." },
      ],
      mcqs: [
        ["EASY", "If Eₓ and E_y are in phase, the wave is", ["linearly polarised", "circularly polarised", "elliptically polarised", "unpolarised"], "A", "The tip moves on a line.", "Types"],
        ["EASY", "Equal amplitudes 90° apart in phase give", ["circular polarisation", "linear polarisation", "no wave", "elliptical with axial ratio 2"], "A", "Tip traces a circle.", "Types"],
        ["MEDIUM", "E = 3 cos(ωt − kz) aₓ + 4 cos(ωt − kz) a_y is linearly polarised at what angle from the x-axis?", ["53.1°", "36.9°", "45°", "90°"], "A", "tan⁻¹(4/3).", "Linear"],
        ["MEDIUM", "E = 2 cos(ωt − kz) aₓ + 3 sin(ωt − kz) a_y is elliptically polarised with an axial ratio of", ["1.5", "1", "0.67", "2.5"], "A", "3/2.", "Elliptical"],
        ["HARD", "A circularly polarised wave received on a linearly polarised antenna loses", ["3 dB", "0 dB", "6 dB", "all its power"], "A", "Half the power.", "Mismatch"],
        ["HARD", "Two linear antennas are misaligned by 60°. The polarisation loss factor is", ["0.25", "0.5", "0.75", "0.866"], "A", "cos² 60°.", "Mismatch"],
      ],
    },
    "Phase and group velocity": {
      lesson: [
        { id: "def", type: "formula", label: "Definitions", expression: "v_p = ω/β;  v_g = dω/dβ" },
        { id: "wg", type: "formula", label: "In a hollow waveguide", expression: "v_p = c/√(1 − (f_c/f)²);  v_g = c√(1 − (f_c/f)²);  v_p v_g = c²" },
        { id: "note", type: "text", heading: "Meaning", body: "Energy and information travel at the group velocity. In a non-dispersive medium v_p = v_g; in a waveguide v_p exceeds c while v_g stays below it." },
      ],
      mcqs: [
        ["EASY", "Group velocity is", ["dω/dβ", "ω/β", "β/ω", "ω β"], "A", "Envelope speed.", "Definitions"],
        ["EASY", "In a non-dispersive medium,", ["v_p = v_g", "v_p > v_g always", "v_g = 0", "v_p v_g = 0"], "A", "ω ∝ β.", "Dispersion"],
        ["MEDIUM", "A waveguide with f_c = 6 GHz at 10 GHz has a phase velocity of", ["3.75 × 10⁸ m/s", "2.4 × 10⁸ m/s", "3 × 10⁸ m/s", "5 × 10⁸ m/s"], "A", "c/0.8.", "Waveguide"],
        ["MEDIUM", "The same guide has a group velocity of", ["2.4 × 10⁸ m/s", "3.75 × 10⁸ m/s", "1.8 × 10⁸ m/s", "3 × 10⁸ m/s"], "A", "0.8c.", "Waveguide"],
        ["HARD", "A medium has ω = 2β². The ratio v_g/v_p is", ["2", "1", "0.5", "4"], "A", "v_p = 2β, v_g = 4β.", "Dispersion"],
        ["HARD", "In a waveguide, which can exceed the speed of light?", ["Phase velocity", "Group velocity", "Energy velocity", "Signal velocity"], "A", "No information travels at v_p.", "Waveguide"],
      ],
    },
    "Propagation in media and skin depth": {
      lesson: [
        { id: "class", type: "text", heading: "Lossy media", body: "γ = α + jβ. The loss tangent σ/(ωε) classifies a medium: ≫ 1 good conductor, ≪ 1 good dielectric. Fields decay as e^(−αz)." },
        { id: "skin", type: "formula", label: "Good conductor", expression: "α = β = √(πfµσ);  skin depth δ = 1/α;  surface resistance R_s = 1/(σδ)" },
        { id: "ex", type: "example", title: "Worked example", question: "Copper (σ = 5.8 × 10⁷ S/m) at 1 MHz.", steps: ["δ = 1/√(π × 10⁶ × 4π × 10⁻⁷ × 5.8 × 10⁷)."], answer: "≈ 66 µm" },
      ],
      mcqs: [
        ["EASY", "Skin depth in a conductor", ["decreases as frequency rises", "increases with frequency", "doesn't depend on frequency", "is always 1 mm"], "A", "δ ∝ 1/√f.", "Skin depth"],
        ["EASY", "A medium is a good conductor when", ["σ/(ωε) ≫ 1", "σ/(ωε) ≪ 1", "σ = 0", "ε = 0"], "A", "Conduction dominates.", "Classification"],
        ["MEDIUM", "Copper (σ = 5.8 × 10⁷ S/m) at 1 MHz has a skin depth of about", ["66 µm", "6.6 µm", "0.66 mm", "2 µm"], "A", "1/√(πfµσ).", "Skin depth"],
        ["MEDIUM", "The same copper at 100 MHz has a skin depth of about", ["6.6 µm", "66 µm", "0.66 µm", "660 µm"], "A", "Ten times smaller.", "Skin depth"],
        ["HARD", "After three skin depths, a field's amplitude has fallen to about", ["5%", "37%", "13.5%", "1%"], "A", "e⁻³.", "Attenuation"],
        ["HARD", "Copper's surface resistance at 1 MHz is about", ["0.26 mΩ", "2.6 mΩ", "26 mΩ", "0.026 mΩ"], "A", "1/(σδ).", "Surface resistance"],
      ],
    },
  },

  "Transmission Lines": {
    "Line equations and characteristic impedance": {
      lesson: [
        { id: "z0", type: "formula", label: "Characteristic impedance", expression: "Z₀ = √((R + jωL)/(G + jωC));  lossless: Z₀ = √(L/C), v = 1/√(LC)" },
        { id: "coax", type: "formula", label: "Coaxial line", expression: "Z₀ = (60/√εᵣ) ln(b/a);  v = c/√εᵣ" },
        { id: "dist", type: "text", heading: "Distortionless line", body: "R/L = G/C makes attenuation and velocity independent of frequency (Heaviside's condition)." },
      ],
      mcqs: [
        ["EASY", "A lossless line has Z₀ =", ["√(L/C)", "√(LC)", "L/C", "1/√(LC)"], "A", "R = G = 0.", "Z₀"],
        ["EASY", "A line is distortionless when", ["R/L = G/C", "R = G", "L = C", "R = 0 only"], "A", "Heaviside condition.", "Distortionless"],
        ["MEDIUM", "L = 250 nH/m and C = 100 pF/m give Z₀ of", ["50 Ω", "75 Ω", "25 Ω", "100 Ω"], "A", "√(2500).", "Z₀"],
        ["MEDIUM", "The same line's velocity is", ["2 × 10⁸ m/s", "3 × 10⁸ m/s", "1 × 10⁸ m/s", "2.5 × 10⁸ m/s"], "A", "1/√(25 × 10⁻¹⁸).", "Velocity"],
        ["HARD", "A coax with b/a = 3.5 and εᵣ = 2.25 has Z₀ of about", ["50 Ω", "75 Ω", "40 Ω", "100 Ω"], "A", "40 ln 3.5.", "Coax"],
        ["HARD", "10 m of that coax delays a signal by", ["50 ns", "33 ns", "75 ns", "100 ns"], "A", "v = 2 × 10⁸ m/s.", "Delay"],
      ],
    },
    "Impedance matching and transformation": {
      lesson: [
        { id: "zin", type: "formula", label: "Input impedance of a lossless line", expression: "Z_in = Z₀ (Z_L + jZ₀ tan βl)/(Z₀ + jZ_L tan βl);  Γ = (Z_L − Z₀)/(Z_L + Z₀)" },
        { id: "special", type: "table", caption: "Special lengths", headers: ["Line", "Z_in"], rows: [["λ/2", "Z_L"], ["λ/4", "Z₀²/Z_L"], ["Short-circuited, λ/8", "jZ₀"], ["Open-circuited, λ/4", "0"]] },
        { id: "match", type: "text", heading: "Matching", body: "A quarter-wave transformer of impedance √(Z₁Z₂) matches real impedances; single or double stubs match complex loads. Return loss = −20 log|Γ| dB." },
      ],
      mcqs: [
        ["EASY", "A quarter-wave transformer matching 100 Ω to a 50 Ω line has impedance", ["70.7 Ω", "75 Ω", "50 Ω", "150 Ω"], "A", "√(50 × 100).", "Quarter-wave"],
        ["EASY", "A half-wavelength line has Z_in equal to", ["Z_L", "Z₀²/Z_L", "0", "∞"], "A", "Repeats every λ/2.", "Special lengths"],
        ["MEDIUM", "A 100 Ω load on a 50 Ω line gives a VSWR of", ["2", "1.5", "3", "4"], "A", "|Γ| = 1/3.", "VSWR"],
        ["MEDIUM", "A short-circuited 50 Ω line λ/8 long has Z_in of", ["j50 Ω", "−j50 Ω", "0", "50 Ω"], "A", "jZ₀ tan 45°.", "Stubs"],
        ["HARD", "Z_L = 50 + j50 Ω on a 50 Ω line gives a VSWR of about", ["2.62", "2", "1.5", "3.41"], "A", "|Γ| = |j/(2 + j)| ≈ 0.447.", "VSWR"],
        ["HARD", "|Γ| = 0.1 corresponds to a return loss of", ["20 dB", "10 dB", "0.1 dB", "40 dB"], "A", "−20 log 0.1.", "Return loss"],
      ],
    },
    "S-parameters and the Smith chart": {
      lesson: [
        { id: "s", type: "text", heading: "S-parameters", body: "S₁₁ is the input reflection with port 2 matched; S₂₁ the forward transmission. Reciprocal networks have S₁₂ = S₂₁; lossless ones have a unitary S matrix, so |S₁₁|² + |S₂₁|² = 1. Insertion loss = −20 log|S₂₁| dB." },
        { id: "smith", type: "text", heading: "Smith chart", body: "Plots normalised impedance z on the Γ plane. The centre is the match (z = 1). Moving along a line rotates around the centre; a full turn is λ/2 and a half turn (λ/4) inverts the normalised impedance." },
      ],
      mcqs: [
        ["EASY", "S₁₁ is the", ["input reflection coefficient with the output matched", "forward gain", "reverse isolation", "output impedance"], "A", "Port 1 reflection.", "S-parameters"],
        ["EASY", "The centre of the Smith chart represents", ["a matched load (z = 1)", "a short circuit", "an open circuit", "a pure inductor"], "A", "Γ = 0.", "Smith chart"],
        ["MEDIUM", "|S₂₁| = 0.5 means an insertion loss of about", ["6 dB", "3 dB", "0.5 dB", "12 dB"], "A", "−20 log 0.5.", "Insertion loss"],
        ["MEDIUM", "A full turn around the Smith chart corresponds to moving", ["λ/2", "λ", "λ/4", "2λ"], "A", "Γ repeats every λ/2.", "Smith chart"],
        ["HARD", "A lossless reciprocal two-port has |S₁₁| = 0.6. |S₂₁| is", ["0.8", "0.4", "0.6", "0.36"], "A", "√(1 − 0.36).", "Lossless networks"],
        ["HARD", "Moving λ/4 toward the generator from z = 2 gives", ["z = 0.5", "z = 2", "z = −2", "z = 4"], "A", "Quarter-wave inversion.", "Smith chart"],
      ],
    },
  },

  "Waveguides, Fibres and Antennas": {
    "Rectangular and circular waveguides": {
      lesson: [
        { id: "fc", type: "formula", label: "Rectangular guide cut-off", expression: "f_c,mn = (c/2) √((m/a)² + (n/b)²)", note: "TE₁₀ (a > b) is dominant with λ_c = 2a. Hollow guides carry no TEM mode." },
        { id: "circ", type: "formula", label: "Circular guide (radius a)", expression: "TE₁₁ (dominant): f_c = 1.841c/(2πa);  TM₀₁: 2.405c/(2πa)" },
        { id: "ex", type: "example", title: "X-band guide", question: "a = 2.286 cm, b = 1.016 cm.", steps: ["TE₁₀: 6.56 GHz; TE₂₀: 13.12 GHz; TE₀₁: 14.76 GHz."], answer: "Single mode from 6.56 to 13.12 GHz" },
      ],
      mcqs: [
        ["EASY", "The dominant mode of a rectangular waveguide (a > b) is", ["TE₁₀", "TM₁₁", "TE₁₁", "TEM"], "A", "Lowest cut-off.", "Modes"],
        ["EASY", "A hollow metal waveguide cannot carry", ["TEM waves", "TE waves", "TM waves", "any wave above cut-off"], "A", "Needs two conductors.", "Modes"],
        ["MEDIUM", "A guide with a = 2.286 cm has a TE₁₀ cut-off of about", ["6.56 GHz", "13.12 GHz", "3.28 GHz", "14.76 GHz"], "A", "c/(2a).", "Cut-off"],
        ["MEDIUM", "The cut-off wavelength of TE₁₀ is", ["2a", "a", "2b", "a/2"], "A", "λ_c = 2a.", "Cut-off"],
        ["HARD", "A 2.286 × 1.016 cm guide is single-moded between", ["6.56 and 13.12 GHz", "6.56 and 14.76 GHz", "3.28 and 6.56 GHz", "13.12 and 14.76 GHz"], "A", "TE₂₀ comes next.", "Single-mode band"],
        ["HARD", "A circular guide of radius 1 cm has a TE₁₁ cut-off of about", ["8.79 GHz", "11.5 GHz", "5.5 GHz", "15 GHz"], "A", "1.841c/(2πa).", "Circular guide"],
      ],
    },
    "Optical fibres": {
      lesson: [
        { id: "na", type: "formula", label: "Numerical aperture", expression: "NA = √(n₁² − n₂²) = sin θ_a (from air)" },
        { id: "v", type: "formula", label: "V-number", expression: "V = (2πa/λ) NA;  single mode if V < 2.405;  step-index modes ≈ V²/2" },
        { id: "loss", type: "text", heading: "Guiding and loss", body: "Light is guided by total internal reflection at the core–cladding boundary. Attenuation is quoted in dB/km (≈ 0.2 dB/km at 1.55 µm in silica); multimode fibres also suffer intermodal dispersion." },
      ],
      mcqs: [
        ["EASY", "Light is guided in an optical fibre by", ["total internal reflection", "diffraction", "metallic reflection", "absorption"], "A", "n₁ > n₂.", "Guiding"],
        ["EASY", "A step-index fibre is single-mode when", ["V < 2.405", "V > 2.405", "V = 10", "NA = 1"], "A", "Only the fundamental mode.", "Single mode"],
        ["MEDIUM", "n₁ = 1.48 and n₂ = 1.46 give an acceptance angle in air of about", ["14°", "24°", "7°", "30°"], "A", "NA ≈ 0.2425.", "Numerical aperture"],
        ["MEDIUM", "50 km of fibre at 0.2 dB/km delivers what fraction of the input power?", ["10%", "1%", "50%", "20%"], "A", "10 dB loss.", "Attenuation"],
        ["HARD", "A fibre with a = 4 µm and NA = 0.1 at 1.3 µm has V of about", ["1.93", "2.41", "3.1", "0.97"], "A", "2π × 4/1.3 × 0.1; single mode.", "V-number"],
        ["HARD", "With NA = 0.1 at 1.55 µm, the largest core radius for single-mode operation is about", ["5.9 µm", "3.7 µm", "12 µm", "2.4 µm"], "A", "2.405λ/(2π NA).", "Single mode"],
      ],
    },
    "Dipole and monopole antennas": {
      lesson: [
        { id: "tab", type: "table", caption: "Antennas", headers: ["Antenna", "Radiation resistance", "Directivity"], rows: [["Hertzian dipole (dl ≪ λ)", "80π²(dl/λ)²", "1.5"], ["Half-wave dipole", "≈ 73 Ω", "1.64 (2.15 dBi)"], ["Quarter-wave monopole on ground", "≈ 36.5 Ω", "3.28"]] },
        { id: "ap", type: "formula", label: "Effective aperture and Friis", expression: "A_e = Dλ²/(4π);  P_r = P_t G_t G_r (λ/(4πR))²" },
      ],
      mcqs: [
        ["EASY", "A half-wave dipole has a radiation resistance of about", ["73 Ω", "36.5 Ω", "50 Ω", "300 Ω"], "A", "Standard value.", "Dipole"],
        ["EASY", "A quarter-wave monopole over a ground plane has a radiation resistance of about", ["36.5 Ω", "73 Ω", "18 Ω", "146 Ω"], "A", "Half of the dipole (image).", "Monopole"],
        ["MEDIUM", "A Hertzian dipole of length λ/50 has a radiation resistance of about", ["0.32 Ω", "3.2 Ω", "0.032 Ω", "73 Ω"], "A", "80π²/2500.", "Hertzian dipole"],
        ["MEDIUM", "A half-wave dipole's directivity of 1.64 is about", ["2.15 dBi", "1.64 dBi", "3 dBi", "0 dBi"], "A", "10 log 1.64.", "Directivity"],
        ["HARD", "P_t = 10 W, G_t = G_r = 10, f = 3 GHz, R = 10 km. The received power is about", ["0.63 nW", "6.3 nW", "63 pW", "0.63 µW"], "A", "1000 × (0.1/(4π × 10⁴))².", "Friis"],
        ["HARD", "A half-wave dipole at 300 MHz has an effective aperture of about", ["0.13 m²", "1.64 m²", "0.08 m²", "0.5 m²"], "A", "1.64 × 1²/(4π).", "Effective aperture"],
      ],
    },
    "Linear antenna arrays": {
      lesson: [
        { id: "af", type: "formula", label: "Uniform N-element array", expression: "ψ = kd cos θ + α;  |AF| = |sin(Nψ/2) / sin(ψ/2)| (max N at ψ = 0)" },
        { id: "types", type: "table", caption: "Beam direction", headers: ["Array", "Phase shift α", "Beam"], rows: [["Broadside", "0", "Perpendicular to the axis"], ["End-fire", "−kd", "Along the axis"]] },
        { id: "rules", type: "text", heading: "Rules", body: "Total pattern = element pattern × array factor (pattern multiplication). A broadside array gets grating lobes once the spacing reaches λ. Two in-phase isotropic elements λ/2 apart have nulls along their axis." },
      ],
      mcqs: [
        ["EASY", "In a broadside array, the elements are fed", ["in phase", "with alternating phase", "with progressive phase −kd", "with random phase"], "A", "α = 0.", "Broadside"],
        ["EASY", "Pattern multiplication says the total pattern is", ["element pattern × array factor", "element pattern + array factor", "array factor only", "element pattern only"], "A", "Identical elements.", "Pattern multiplication"],
        ["MEDIUM", "An end-fire array with spacing λ/4 needs a progressive phase of", ["−90°", "0°", "−180°", "−45°"], "A", "−kd = −π/2.", "End-fire"],
        ["MEDIUM", "Two in-phase isotropic sources λ/2 apart have pattern nulls at", ["θ = 0° and 180° (along the axis)", "θ = 90°", "θ = 45°", "no angle"], "A", "Path difference λ/2 along the axis.", "Two-element array"],
        ["HARD", "A 4-element broadside array with λ/2 spacing has its first null at what angle from the array axis?", ["60°", "30°", "45°", "75.5°"], "A", "ψ = π/2 = π cos θ.", "Nulls"],
        ["HARD", "A broadside array starts to show grating lobes when the spacing reaches", ["λ", "λ/2", "λ/4", "2λ"], "A", "ψ = 2π at θ = 0.", "Grating lobes"],
      ],
    },
  },
};
