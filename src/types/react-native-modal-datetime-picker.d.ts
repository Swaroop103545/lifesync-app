declare module 'react-native-modal-datetime-picker' {
  import * as React from 'react';
  import { ViewProps } from 'react-native';

  export type DateTimePickerMode = 'date' | 'time' | 'datetime';

  export interface DateTimePickerModalProps extends ViewProps {
    isVisible: boolean;
    mode?: DateTimePickerMode;
    is24Hour?: boolean;
    onConfirm: (date: Date) => void;
    onCancel: () => void;
    date?: Date;
    minimumDate?: Date;
    maximumDate?: Date;
    headerTextIOS?: string;
    cancelTextIOS?: string;
    confirmTextIOS?: string;
  }

  export default class DateTimePickerModal extends React.Component<DateTimePickerModalProps> {}
}


