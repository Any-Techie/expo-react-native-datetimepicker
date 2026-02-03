# Examples

Copy-paste examples for **@expo-react-native/datetimepicker**. See the main [README](../README.md) for installation and API.

---

## Basic date picker

```tsx
import React, { useState } from 'react';
import DateTimePicker from '@expo-react-native/datetimepicker';

export default function DateScreen() {
  const [date, setDate] = useState(new Date());

  return (
    <DateTimePicker
      value={date}
      mode="date"
      onChange={(event, selectedDate) => {
        if (selectedDate) setDate(selectedDate);
      }}
    />
  );
}
```

---

## Android: open picker on button press

```tsx
import React, { useState } from 'react';
import { Button } from 'react-native';
import { DateTimePickerAndroid } from '@expo-react-native/datetimepicker';

export default function AndroidDateScreen() {
  const [date, setDate] = useState(new Date());

  const openPicker = () => {
    DateTimePickerAndroid.open({
      value: date,
      mode: 'date',
      onChange: (event, selectedDate) => {
        if (event.type === 'set' && selectedDate) setDate(selectedDate);
      },
    });
  };

  return <Button title="Select date" onPress={openPicker} />;
}
```

---

## Date + time with platform check

```tsx
import React, { useState } from 'react';
import { View, Text, Button, Platform } from 'react-native';
import DateTimePicker, { DateTimePickerAndroid } from '@expo-react-native/datetimepicker';

export default function DateTimeScreen() {
  const [date, setDate] = useState(new Date());

  const onChange = (event: { type: string }, selected?: Date) => {
    if (event.type === 'set' && selected) setDate(selected);
  };

  const openDate = () => {
    DateTimePickerAndroid.open({ value: date, mode: 'date', onChange });
  };
  const openTime = () => {
    DateTimePickerAndroid.open({ value: date, mode: 'time', is24Hour: true, onChange });
  };

  return (
    <View style={{ padding: 20 }}>
      <Text>{date.toLocaleString()}</Text>
      {Platform.OS === 'ios' ? (
        <>
          <DateTimePicker value={date} mode="date" onChange={onChange} />
          <DateTimePicker value={date} mode="time" onChange={onChange} />
        </>
      ) : (
        <>
          <Button title="Date" onPress={openDate} />
          <Button title="Time" onPress={openTime} />
        </>
      )}
    </View>
  );
}
```

---

## Theme-responsive (follow app light/dark)

```tsx
import React, { useState } from 'react';
import DateTimePicker, { useDateTimePickerTheme } from '@expo-react-native/datetimepicker';

export default function ThemedPicker() {
  const [date, setDate] = useState(new Date());
  const { themeVariant } = useDateTimePickerTheme();

  return (
    <DateTimePicker
      value={date}
      mode="date"
      themeVariant={themeVariant}
      onChange={(e, d) => d && setDate(d)}
    />
  );
}
```

---

## Min/max date

```tsx
const minDate = new Date(2020, 0, 1);
const maxDate = new Date(2030, 11, 31);

<DateTimePicker
  value={date}
  mode="date"
  minimumDate={minDate}
  maximumDate={maxDate}
  onChange={(e, d) => d && setDate(d)}
/>
```

---

## Android: Material design + title

```tsx
DateTimePickerAndroid.open({
  value: date,
  mode: 'date',
  design: 'material',
  title: 'Select date',
  onChange: (e, d) => d && setDate(d),
});
```

---

## Dismiss and neutral button (Android)

```tsx
DateTimePickerAndroid.open({
  value: date,
  mode: 'date',
  onChange: (event, selectedDate) => {
    if (event.type === 'set' && selectedDate) setDate(selectedDate);
    if (event.type === 'dismissed') console.log('Dismissed');
    if (event.type === 'neutralButtonPressed') setDate(new Date());
  },
  neutralButton: { label: 'Clear' },
});
```

---

**Support the project:** [Buy Me a Coffee](https://buymeacoffee.com/anytechie).
