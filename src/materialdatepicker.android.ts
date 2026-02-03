import { DATE_SET_ACTION, DISMISS_ACTION } from './constants';
import { toMilliseconds } from './utils';
import RNMaterialDatePickerAndroid, {
  type DatePickerOpenParams,
} from './specs/NativeModuleMaterialDatePicker';
import type { DatePickerOptions, DateTimePickerResult } from './types';

export default class MaterialDatePickerAndroid {
  static async open(
    options: DatePickerOptions & Record<string, unknown>,
  ): Promise<DateTimePickerResult> {
    toMilliseconds(options, 'value', 'minimumDate', 'maximumDate');
    return RNMaterialDatePickerAndroid.open(options as unknown as DatePickerOpenParams);
  }

  static async dismiss(): Promise<boolean> {
    return RNMaterialDatePickerAndroid.dismiss();
  }

  static dateSetAction: 'dateSetAction' = DATE_SET_ACTION;
  static dismissedAction: 'dismissedAction' = DISMISS_ACTION;
}
