export type RefrigerantCode = 'R410A' | 'R32' | 'R22';
export type PressureUnit = 'bar' | 'psi';
export type SaturationPhase = 'dew' | 'bubble';

const ATMOSPHERIC_PRESSURE_BAR = 1.01325;
const PSI_PER_BAR = 14.5037738;

// NIST / ASHRAE saturation reference points: [temperature (°C), absolute pressure (bar)]
type SaturationPoint = readonly [number, number];

const SATURATION_TABLES: Record<`${RefrigerantCode}:${SaturationPhase}`, readonly SaturationPoint[]> = {
	'R410A:bubble': [
		[-60, 0.64], [-50, 1.09], [-40, 1.76], [-30, 2.70], [-20, 4.00], [-10, 5.73],
		[0, 7.99], [10, 10.86], [20, 14.45], [30, 18.85], [40, 24.22], [50, 30.65], [60, 38.30], [65, 42.68],
	],
	'R410A:dew': [
		[-60, 0.63], [-50, 1.08], [-40, 1.75], [-30, 2.69], [-20, 3.98], [-10, 5.71],
		[0, 7.96], [10, 10.81], [20, 14.37], [30, 18.74], [40, 24.08], [50, 30.45], [60, 38.00], [65, 42.34],
	],
	'R32:dew': [
		[-60, 0.65], [-50, 1.10], [-40, 1.77], [-30, 2.73], [-20, 4.06], [-10, 5.83],
		[0, 8.13], [10, 11.07], [20, 14.74], [30, 19.28], [40, 24.78], [50, 31.41], [60, 39.33], [65, 43.82],
	],
	'R32:bubble': [
		[-60, 0.65], [-50, 1.10], [-40, 1.77], [-30, 2.73], [-20, 4.06], [-10, 5.83],
		[0, 8.13], [10, 11.07], [20, 14.74], [30, 19.28], [40, 24.78], [50, 31.41], [60, 39.33], [65, 43.82],
	],
	'R22:dew': [
		[-60, 0.37], [-50, 0.64], [-40, 1.05], [-30, 1.64], [-20, 2.45], [-10, 3.55],
		[0, 4.98], [10, 6.81], [20, 9.10], [30, 11.92], [40, 15.34], [50, 19.43], [60, 24.28], [65, 27.01],
	],
	'R22:bubble': [
		[-60, 0.37], [-50, 0.64], [-40, 1.05], [-30, 1.64], [-20, 2.45], [-10, 3.55],
		[0, 4.98], [10, 6.81], [20, 9.10], [30, 11.92], [40, 15.34], [50, 19.43], [60, 24.28], [65, 27.01],
	],
};

/**
 * Calculates saturation temperature (°C) from gauge pressure using
 * Clausius-Clapeyron log-pressure interpolation over NIST/ASHRAE reference points.
 * Returns null if pressure is out of valid saturation range.
 */
export function calculateSaturationTemp(
	refrigerant: RefrigerantCode,
	gaugePressure: number,
	unit: PressureUnit = 'bar',
	phase: SaturationPhase = 'dew',
): number | null {
	if (!Number.isFinite(gaugePressure)) return null;

	const gaugeBar = unit === 'psi' ? gaugePressure / PSI_PER_BAR : gaugePressure;
	const absBar = gaugeBar + ATMOSPHERIC_PRESSURE_BAR;
	const effectivePhase: SaturationPhase = refrigerant === 'R410A' ? phase : 'dew';
	const table = SATURATION_TABLES[`${refrigerant}:${effectivePhase}`];

	const first = table[0];
	const last = table[table.length - 1];
	if (!first || !last || absBar < first[1] || absBar > last[1]) return null;

	for (let i = 0; i < table.length - 1; i++) {
		const [t0, p0] = table[i];
		const [t1, p1] = table[i + 1];
		if (absBar >= p0 && absBar <= p1) {
			const lnP = Math.log(absBar);
			const lnP0 = Math.log(p0);
			const lnP1 = Math.log(p1);
			const ratio = (lnP - lnP0) / (lnP1 - lnP0);
			const invT0 = 1 / (t0 + 273.15);
			const invT1 = 1 / (t1 + 273.15);
			const invT = invT0 + ratio * (invT1 - invT0);
			return 1 / invT - 273.15;
		}
	}

	return null;
}
