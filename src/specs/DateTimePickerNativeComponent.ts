import type { ViewProps } from 'react-native';
import type { ColorValue } from 'react-native';
import type { HostComponent } from 'react-native';
import type {
  BubblingEventHandler,
  Double,
  Int32,
  WithDefault,
} from 'react-native/Libraries/Types/CodegenTypes';
import codegenNativeComponent from 'react-native/Libraries/Utilities/codegenNativeComponent';

type DateTimePickerEvent = Readonly<{
  timestamp: Double;
  utcOffset: Int32;
}>;

type NativeProps = Readonly<
  ViewProps & {
    accentColor?: ColorValue | null;
    date?: Double | null;
    displayIOS?: WithDefault<'default' | 'spinner' | 'compact' | 'inline', 'default'>;
    locale?: string | null;
    maximumDate?: Double | null;
    minimumDate?: Double | null;
    minuteInterval?: Int32 | null;
    mode?: WithDefault<'date' | 'time' | 'datetime' | 'countdown', 'date'>;
    onChange?: BubblingEventHandler<DateTimePickerEvent> | null;
    onPickerDismiss?: BubblingEventHandler<null> | null;
    textColor?: ColorValue | null;
    themeVariant?: WithDefault<'dark' | 'light' | 'unspecified', 'unspecified'>;
    timeZoneName?: string | null;
    timeZoneOffsetInMinutes?: Double | null;
    enabled?: WithDefault<boolean, true>;
  }
>;

export default codegenNativeComponent<NativeProps>('RNDateTimePicker', {
  excludedPlatforms: ['android'],
  interfaceOnly: true,
}) as HostComponent<NativeProps>;
