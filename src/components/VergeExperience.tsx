'use client';

import { useState } from 'react';
import { calculateBuildSpec, type CalculatedBuildSpec, type HardwareSelection } from '@/lib/configurator';
import { BriefingForm } from './BriefingForm';
import { HardwareConfigurator } from './HardwareConfigurator';

export function VergeConfigAndBriefing() {
  const [selection, setSelection] = useState<HardwareSelection>({
    sensor: 'lidar-solid',
    compute: 'edge-orin',
    battery: 'extended-95',
  });
  const [lockedSpec, setLockedSpec] = useState<CalculatedBuildSpec>(() =>
    calculateBuildSpec({
      sensor: 'lidar-solid',
      compute: 'edge-orin',
      battery: 'extended-95',
    })
  );

  return (
    <>
      <HardwareConfigurator
        selection={selection}
        onChange={(next) => {
          setSelection(next);
          setLockedSpec(calculateBuildSpec(next));
        }}
        onLockSpec={setLockedSpec}
      />
      <BriefingForm attachedSpec={lockedSpec} />
    </>
  );
}
