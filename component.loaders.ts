import { IRemoteControlLoader } from '@directum/sungero-remote-component-types';

import * as CalendarCoverLoader from './src/loaders/calendar-card-loader';

// Загрузчики контролов компонента.
const loaders: Record<string, IRemoteControlLoader> = {
  'calendar-card-loader': CalendarCoverLoader
};

export default loaders;
