import React from "react";
import { TextInput, StyleSheet, View, Text, TextInputProps } from "react-native";
import Colors from "../../utils/colors";
import Spacing from "../../utils/spacing";
import Typography from "../../utils/typography";

interface Props extends TextInputProps {
  label: string;
  error?: string;
  touched?: boolean;
}

const TextInputField: React.FC<Props> = ({ label, error, touched, ...props }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        style={[styles.input, error && touched ? styles.inputError : null]}
        placeholderTextColor={Colors.gray}
        {...props}
      />
      {error && touched ? <Text style={styles.errorText}>{error}</Text> : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: "100%",
    marginBottom: Spacing.lg,
  },
  label: {
    fontSize: Typography.fontSizeSM,
    marginBottom: Spacing.xs,
    color: Colors.grayDark,
  },
  input: {
    borderWidth: 1,
    borderColor: Colors.gray,
    borderRadius: 8,
    padding: Spacing.md,
    fontSize: Typography.fontSizeMD,
    color: Colors.grayDark,
    backgroundColor: Colors.white,
  },
  inputError: {
    borderColor: Colors.danger,
  },
  errorText: {
    color: Colors.danger,
    fontSize: Typography.fontSizeSM,
    marginTop: Spacing.xs,
  },
});

export default TextInputField;
