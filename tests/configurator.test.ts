import { describe, expect, it } from 'vitest';
import { calculateBuildSpec, formatUsd } from '@/lib/configurator';

describe('calculateBuildSpec', () => {
  it('computes base field build accurately', () => {
    const spec = calculateBuildSpec({
      sensor: 'lidar-solid',
      compute: 'edge-orin',
      battery: 'standard-60',
    });

    expect(spec.totalPriceUsd).toBe(26500);
    expect(spec.totalWeightKg).toBe(4.42);
    expect(spec.tier).toBe('Field');
    expect(spec.accuracyLabel).toBe('1.2 mm');
  });

  it('upgrades to Enterprise Fleet on dual neural compute', () => {
    const spec = calculateBuildSpec({
      sensor: 'thermal-dual',
      compute: 'dual-neural',
      battery: 'extended-95',
    });

    expect(spec.totalPriceUsd).toBe(33600);
    expect(spec.tier).toBe('Enterprise Fleet');
    expect(spec.accuracyLabel).toBe('0.1°C NETD');
    expect(spec.enduranceMin).toBeGreaterThan(80);
  });

  it('increases price monotonically from standard to extended battery', () => {
    const std = calculateBuildSpec({
      sensor: 'multispectral',
      compute: 'edge-orin',
      battery: 'standard-60',
    });
    const ext = calculateBuildSpec({
      sensor: 'multispectral',
      compute: 'edge-orin',
      battery: 'extended-95',
    });

    expect(ext.totalPriceUsd).toBeGreaterThan(std.totalPriceUsd);
    expect(ext.enduranceMin).toBeGreaterThan(std.enduranceMin);
  });

  it('formats USD currency without decimals', () => {
    expect(formatUsd(33600)).toBe('$33,600');
  });
});
