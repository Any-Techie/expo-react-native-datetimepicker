import type { TurboModule } from 'react-native/Libraries/TurboModule/RCTExport';
import { TurboModuleRegistry } from 'react-native';

export type TimePickerOpenParams = Readonly<{
  value?: number;
  dialogButtons?: Readonly<Record<string, string>>;
  initialInputMode?: string;
  title?: string;
  is24Hour?: boolean;
  timeZoneOffsetInMinutes?: number;
}>;

type TimeSetAction = 'timeSetAction' | 'dismissedAction';
type TimePickerResult = Readonly<{
  action: TimeSetAction;
  timestamp: number;
  utcOffset: number;
}>;

export interface Spec extends TurboModule {
  dismiss(): Promise<boolean>;
  open(params: TimePickerOpenParams): Promise<TimePickerResult>;
}

export default TurboModuleRegistry.getEnforcing<Spec>('RNCMaterialTimePicker');
