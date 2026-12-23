import type { BatteryOptionId, ComputeOptionId, SensorOptionId } from './cms/types';

export interface ConfigOption<T extends string> {
  id: T;
  label: string;
  spec: string;
  priceUsd: number;
  weightKg: number;
}

export const SENSOR_OPTIONS: ConfigOption<SensorOptionId>[] = [
  {
    id: 'lidar-solid',
    label: 'Solid-State LiDAR',
    spec: '1.2 mm RMSE · 1.8M pts/s',
    priceUsd: 6400,
    weightKg: 0.92,
  },
  {
    id: 'thermal-dual',
    label: 'Dual Thermal IR',
    spec: '0.1°C NETD · 640×512 LWIR',
    priceUsd: 8900,
    weightKg: 1.08,
  },
  {
    id: 'multispectral',
    label: 'Multispectral Array',
    spec: '5-Band Radiometric · Global Shutter',
    priceUsd: 10200,
    weightKg: 1.15,
  },
];

export const COMPUTE_OPTIONS: ConfigOption<ComputeOptionId>[] = [
  {
    id: 'edge-orin',
    label: 'Single Edge Core',
    spec: '100 TOPS · Offline SLAM',
    priceUsd: 3800,
    weightKg: 0.45,
  },
  {
    id: 'dual-neural',
    label: 'Dual Neural Rack',
    spec: '275 TOPS · Real-Time Anomaly ML',
    priceUsd: 7200,
    weightKg: 0.78,
  },
];

export const BATTERY_OPTIONS: ConfigOption<BatteryOptionId>[] = [
  {
    id: 'standard-60',
    label: 'Standard 60 Wh',
    spec: '62 min nominal endurance',
    priceUsd: 1400,
    weightKg: 0.65,
  },
  {
    id: 'extended-95',
    label: 'Extended 95 Wh',
    spec: '94 min nominal endurance',
    priceUsd: 2600,
    weightKg: 1.02,
  },
];

export const BASE_CHASSIS_PRICE_USD = 14900;
export const BASE_CHASSIS_WEIGHT_KG = 2.4;

export interface HardwareSelection {
  sensor: SensorOptionId;
  compute: ComputeOptionId;
  battery: BatteryOptionId;
}

export interface CalculatedBuildSpec {
  selection: HardwareSelection;
  sensorLabel: string;
  computeLabel: string;
  batteryLabel: string;
  totalPriceUsd: number;
  totalWeightKg: number;
  enduranceMin: number;
  accuracyLabel: string;
  tier: 'Field' | 'Enterprise Fleet';
}

export function calculateBuildSpec(selection: HardwareSelection): CalculatedBuildSpec {
  const sensor = SENSOR_OPTIONS.find((item) => item.id === selection.sensor) ?? SENSOR_OPTIONS[0];
  const compute = COMPUTE_OPTIONS.find((item) => item.id === selection.compute) ?? COMPUTE_OPTIONS[0];
  const battery = BATTERY_OPTIONS.find((item) => item.id === selection.battery) ?? BATTERY_OPTIONS[0];

  const totalPriceUsd = BASE_CHASSIS_PRICE_USD + sensor.priceUsd + compute.priceUsd + battery.priceUsd;
  const totalWeightKg = Number(
    (BASE_CHASSIS_WEIGHT_KG + sensor.weightKg + compute.weightKg + battery.weightKg).toFixed(2)
  );

  const baseEndurance = battery.id === 'extended-95' ? 98 : 66;
  const computeDrawPenalty = compute.id === 'dual-neural' ? 6 : 0;
  const payloadWeightPenalty = Math.max(0, Math.round((sensor.weightKg - 0.9) * 10));
  const enduranceMin = Math.max(40, baseEndurance - computeDrawPenalty - payloadWeightPenalty);

  const accuracyLabel =
    sensor.id === 'lidar-solid' ? '1.2 mm' : sensor.id === 'thermal-dual' ? '0.1°C NETD' : '5-Band';

  const tier: 'Field' | 'Enterprise Fleet' =
    totalPriceUsd >= 30000 || compute.id === 'dual-neural' ? 'Enterprise Fleet' : 'Field';

  return {
    selection: {
      sensor: sensor.id,
      compute: compute.id,
      battery: battery.id,
    },
    sensorLabel: sensor.label,
    computeLabel: compute.label,
    batteryLabel: battery.label,
    totalPriceUsd,
    totalWeightKg,
    enduranceMin,
    accuracyLabel,
    tier,
  };
}

export function formatUsd(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(amount);
}
