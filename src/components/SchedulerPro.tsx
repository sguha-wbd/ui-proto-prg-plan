import { forwardRef } from 'react';
import { BryntumSchedulerPro } from '@bryntum/schedulerpro-react';
import type { BryntumSchedulerProProps } from '@bryntum/schedulerpro-react';
import { schedulerProProps } from '../schedulerProConfig';

type SchedulerProProps = BryntumSchedulerProProps;

const SchedulerPro = forwardRef<BryntumSchedulerPro, SchedulerProProps>(
  (props, ref) => <BryntumSchedulerPro ref={ref} {...schedulerProProps} {...props} />,
);

SchedulerPro.displayName = 'SchedulerPro';

export default SchedulerPro;
