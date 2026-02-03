import type { TurboModule } from 'react-native/Libraries/TurboModule/RCTExport';
import { TurboModuleRegistry } from 'react-native';

export type DatePickerOpenParams = Readonly<{
  value?: number;
  dialogButtons?: Readonly<Record<string, string>>;
  initialInputMode?: string;
  title?: string;
  maximumDate?: number;
  minimumDate?: number;
  fullscreen?: boolean;
  testID?: string;
  timeZoneName?: number;
  timeZoneOffsetInMinutes?: number;
  firstDayOfWeek?: number;
  startOnYearSelection?: boolean;
}>;

type DateSetAction = 'dateSetAction' | 'dismissedAction';
type DatePickerResult = Readonly<{
  action: DateSetAction;
  timestamp: number;
  utcOffset: number;
}>;

export interface Spec extends TurboModule {
  dismiss(): Promise<boolean>;
  open(params: DatePickerOpenParams): Promise<DatePickerResult>;
}

export default TurboModuleRegistry.getEnforcing<Spec>('RNCMaterialDatePicker');
