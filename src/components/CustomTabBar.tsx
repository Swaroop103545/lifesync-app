import React, { useRef, useEffect, useContext } from "react";
import {
  View,
  TouchableOpacity,
  Text,
  StyleSheet,
  Dimensions,
  Animated,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { ThemeContext } from "../themes/ThemeContext";

const { width } = Dimensions.get("window");
const TAB_COUNT = 5;
const TAB_WIDTH = width / TAB_COUNT;

type Props = {
  state: any;
  descriptors: any;
  navigation: any;
};

export default function CustomTabBar({ state, descriptors, navigation }: Props) {
  const translateX = useRef(new Animated.Value(state.index * TAB_WIDTH)).current;
  const { theme } = useContext(ThemeContext);

  useEffect(() => {
    Animated.spring(translateX, {
      toValue: state.index * TAB_WIDTH,
      useNativeDriver: true,
    }).start();
  }, [state.index]);

  return (
    <View style={[styles.container, { backgroundColor: theme.card }]}>
      {/* Background Highlight (pill style) */}
      <Animated.View
        style={[
          styles.highlight,
          {
            transform: [{ translateX }],
            width: TAB_WIDTH * 0.8,
            backgroundColor: theme.primary,
          },
        ]}
      />

      {state.routes.map((route: any, index: number) => {
        const { options } = descriptors[route.key];
        const label =
          options.tabBarLabel !== undefined
            ? options.tabBarLabel
            : options.title !== undefined
            ? options.title
            : route.name;

        let iconName: keyof typeof Ionicons.glyphMap = "home";
        if (route.name === "Home") iconName = "home";
        if (route.name === "Tasks") iconName = "checkmark-done";
        if (route.name === "Habits") iconName = "leaf";
        if (route.name === "Tracker") iconName = "bar-chart";
        if (route.name === "Profile") iconName = "person";

        const isFocused = state.index === index;

        // Bounce animation for icon
        const scaleAnim = useRef(new Animated.Value(isFocused ? 1.2 : 1)).current;
        useEffect(() => {
          Animated.spring(scaleAnim, {
            toValue: isFocused ? 1.2 : 1,
            friction: 4,
            useNativeDriver: true,
          }).start();
        }, [isFocused]);

        return (
          <TouchableOpacity
            key={route.key}
            accessibilityRole="button"
            accessibilityState={isFocused ? { selected: true } : {}}
            onPress={() => navigation.navigate(route.name)}
            style={[styles.tab, { width: TAB_WIDTH }]}
            activeOpacity={0.8}
          >
            <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
              <Ionicons
                name={iconName}
                size={24}
                color={isFocused ? "#fff" : theme.secondaryText}
              />
            </Animated.View>
            {isFocused && (
              <Text style={[styles.label, { color: "#fff" }]}>{label}</Text>
            )}
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    // borderRadius: 40,
    paddingVertical: 18,
    alignItems: "center",
    position: "relative",
  },
  highlight: {
    position: "absolute",
    height: 50,
    borderRadius: 25,
    left: TAB_WIDTH * 0.1,
  },
  tab: {
    alignItems: "center",
    justifyContent: "center",
  },
  label: {
    fontSize: 8,
    fontWeight: "600",
    marginTop: 2,
  },
});
