import React from "react";
import { View, StyleSheet, Text } from "react-native";
import { Formik } from "formik";
import * as Yup from "yup";
import TextInputField from "../../components/common/TextInputField";
import PrimaryButton from "../../components/common/PrimaryButton";
import SecondaryButton from "../../components/common/SecondaryButton";
import Spacing from "../../utils/spacing";
import Colors from "../../utils/colors";
import { SIGNUP_SCHEMA } from "../../utils/Schema";

export default function SignupScreen({ navigation }: any) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Sign Up</Text>

      <Formik
        initialValues={{ name: "", email: "", password: "", confirmPassword: "" }}
        validationSchema={SIGNUP_SCHEMA}
        onSubmit={(values) => {
          console.log("Signup Data:", values);
          navigation.replace("Home");
        }}
      >
        {({ handleChange, handleBlur, handleSubmit, values, errors, touched }) => (
          <View style={styles.formContainer}>
            <TextInputField
              label="Full Name"
              placeholder="Enter your name"
              onChangeText={handleChange("name")}
              onBlur={handleBlur("name")}
              value={values.name}
              error={errors.name}
              touched={touched.name}
            />

            <TextInputField
              label="Email"
              placeholder="Enter your email"
              onChangeText={handleChange("email")}
              onBlur={handleBlur("email")}
              value={values.email}
              error={errors.email}
              touched={touched.email}
              keyboardType="email-address"
              autoCapitalize="none"
            />

            <TextInputField
              label="Password"
              placeholder="Enter your password"
              secureTextEntry
              onChangeText={handleChange("password")}
              onBlur={handleBlur("password")}
              value={values.password}
              error={errors.password}
              touched={touched.password}
            />

            <TextInputField
              label="Confirm Password"
              placeholder="Re-enter your password"
              secureTextEntry
              onChangeText={handleChange("confirmPassword")}
              onBlur={handleBlur("confirmPassword")}
              value={values.confirmPassword}
              error={errors.confirmPassword}
              touched={touched.confirmPassword}
            />

            <PrimaryButton title="Sign Up" onPress={handleSubmit as any} />

            <SecondaryButton
              title="Already have an account? Login"
              onPress={() => navigation.navigate("Login")}
              style={{ marginTop: Spacing.md }}
            />
          </View>
        )}
      </Formik>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    justifyContent: "center",
    alignItems: "center",
    padding: Spacing.lg,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: Spacing.xl,
    color: Colors.grayDark,
  },
  formContainer: {
    width: "100%",
  },
});
