export const artifacts = {
  none: 'مانور کامل',
  early: 'پایان زودرس',
  cough: 'سرفه در ثانیه اول',
  slow: 'شروع کند',
};

// ATS/ERS 2019 Table 7 flags usability separately for FEV₁ and FVC.
// The ratio requires both values; peak flow reporting requires acceptable FEV₁.
const artifactQuality = {
  none: { fev1:'acceptable', fvc:'acceptable', ratio:'acceptable', pef:'acceptable' },
  early: { fev1:'acceptable', fvc:'unacceptable', ratio:'unusable', pef:'acceptable' },
  cough: { fev1:'unusable', fvc:'acceptable', ratio:'unusable', pef:'unusable' },
  slow: { fev1:'unusable', fvc:'unusable', ratio:'unusable', pef:'unusable' },
};

const durationByShape = { normal: 4, obstructive: 8, restrictive: 3 };
const smoothStep = x => x * x * (3 - 2 * x);

function lungEmptying(shape, ratio) {
  if (shape === 'fixed') {
    const ramp = 0.16;
    const duration = (1 - ramp / 2) / ratio + ramp;
    const cumulative = (time) => {
      if (time <= 0) return 0;
      if (time >= duration) return 1;
      const denominator = duration - ramp;
      if (time < ramp) return time ** 2 / (2 * ramp * denominator);
      if (time > duration - ramp) return 1 - (duration - time) ** 2 / (2 * ramp * denominator);
      return (time - ramp / 2) / denominator;
    };
    return { duration, cumulative };
  }

  const duration = durationByShape[shape];
  const peakTime = 0.13;
  const tailDuration = duration - peakTime;
  const slow = 1.4;
  const fast = duration * 2.5;
  // Integrate two expiratory components with a common peak and different decay rates.
  const cdf = (time, exponent) => {
    const rampArea = peakTime / 2;
    const tailArea = tailDuration / (exponent + 1);
    if (time < peakTime) return time ** 2 / (2 * peakTime * (rampArea + tailArea));
    const remaining = Math.max(0, (duration - time) / tailDuration);
    return 1 - tailArea * remaining ** (exponent + 1) / (rampArea + tailArea);
  };
  const fastShare = (ratio - cdf(1, slow)) / (cdf(1, fast) - cdf(1, slow));
  return {
    duration,
    cumulative: (time) => fastShare * cdf(time, fast) + (1 - fastShare) * cdf(time, slow),
  };
}

export function maneuver(pair, shape, artifact = 'none') {
  const [fev1, fvc] = pair;
  const { duration, cumulative } = lungEmptying(shape, fev1 / fvc);
  const endedEarly = artifact === 'early';
  const slowStart = artifact === 'slow' ? 0.6 : 0;
  const end = endedEarly ? 1.3 : duration + slowStart;
  const position = (t) => {
    if (slowStart) {
      // Low flow before the forced effort gives this preset an excessive back-extrapolated volume.
      const earlyShare = 0.15;
      const leadIn = smoothStep(Math.min(1, t / slowStart));
      const forcedTime = Math.max(0, t - slowStart);
      return fvc * (earlyShare * leadIn + (1 - earlyShare) * cumulative(forcedTime));
    }
    if (artifact === 'cough' && t > 0.26 && t < 0.64) {
      const phase = (t - 0.26) / 0.38;
      return fvc * cumulative(t) - 0.14 * Math.sin(Math.PI * phase) ** 2;
    }
    return fvc * cumulative(t);
  };
  const stepCount = Math.ceil(end / 0.015);
  const samples = Array.from({ length: stepCount + 1 }, (_, index) => {
    const time = end * index / stepCount;
    const before = Math.max(0, time - 0.001);
    const after = Math.min(end, time + 0.001);
    return { time, volume: position(time), flow: (position(after) - position(before)) / (after - before) };
  });
  const finishedVolume = position(end);
  const inspiration = endedEarly ? [] : Array.from({ length: 121 }, (_, index) => {
    const progress = index / 120;
    const profile = shape === 'fixed'
      ? smoothStep(Math.min(1, progress / 0.13, (1 - progress) / 0.13))
      : Math.sin(Math.PI * progress) ** 0.62;
    const peak = shape === 'fixed' ? 2.0 : Math.min(5.4, fvc * 1.15);
    return { volume: finishedVolume * (1 - progress), flow: -peak * profile };
  });
  const firstSecond = position(1);
  const valid = artifact === 'none';
  return {
    fev1: firstSecond, fvc: finishedVolume, ratio: firstSecond / finishedVolume,
    pef: Math.max(...samples.map(point => point.flow)), samples, inspiration, valid, end, endedEarly,
    artifact, quality: { ...artifactQuality[artifact] },
  };
}

export function bronchodilator(before, after, predicted) {
  const indices = before.map((baseline, i) => {
    const delta = after[i] - baseline;
    // Round computation noise before comparing inclusive decimal boundaries.
    const stable = (number) => Number(number.toFixed(10));
    return {
      delta: stable(delta),
      baselinePercent: stable(100 * delta / baseline),
      predictedPercent: stable(100 * delta / predicted[i]),
    };
  });
  return {
    indices,
    ers: indices.some(value => value.predictedPercent > 10),
    gina: indices.some(value => value.delta >= 0.2 && value.baselinePercent >= 12),
  };
}

export function lungVolumes({ irv, tv, erv, rv }) {
  return { ic: irv + tv, frc: erv + rv, vc: irv + tv + erv, tlc: irv + tv + erv + rv };
}
