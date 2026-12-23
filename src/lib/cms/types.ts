export type DeploymentCategory = 'energy' | 'infrastructure' | 'datacenter';

export type SensorOptionId = 'lidar-solid' | 'thermal-dual' | 'multispectral';
export type ComputeOptionId = 'edge-orin' | 'dual-neural';
export type BatteryOptionId = 'standard-60' | 'extended-95';

export interface DeploymentMetric {
  label: string;
  value: string;
  unit: string;
}

export interface DeploymentHardwareConfig {
  sensor: SensorOptionId;
  compute: ComputeOptionId;
  battery: BatteryOptionId;
  unitCount: number;
}

export interface DeploymentSeo {
  title: string;
  description: string;
}

export interface Deployment {
  slug: string;
  title: string;
  client: string;
  category: DeploymentCategory;
  location: string;
  publishedAt: string;
  summary: string;
  challenge: string;
  solution: string;
  metrics: DeploymentMetric[];
  hardwareConfig: DeploymentHardwareConfig;
  seo: DeploymentSeo;
}

export interface CmsSourceMeta {
  provider: 'local-json' | 'sanity';
  totalRecords: number;
}
