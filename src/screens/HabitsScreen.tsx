import React, { useRef, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Dimensions,
  Animated,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { AnimatedCircularProgress } from "react-native-circular-progress";

const { width } = Dimensions.get("window");
const CARD_SIZE = width / 2 - 24;

type Habit = {
  id: string;
  title: string;
  progress: number; // %
  color: string;
};

const habits: Habit[] = [
  { id: "1", title: "Workout", progress: 75, color: "#ff6b6b" },
  { id: "2", title: "Read", progress: 50, color: "#6c5ce7" },
  { id: "3", title: "Meditate", progress: 30, color: "#00b894" },
  { id: "4", title: "Drink Water", progress: 90, color: "#0984e3" },
];

// ✅ Extracted HabitCard so we can safely use hooks
function HabitCard({ item, index }: { item: Habit; index: number }) {
  const translateY = useRef(new Animated.Value(20)).current;
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(opacity, {
        toValue: 1,
        duration: 400,
        delay: index * 120,
        useNativeDriver: true,
      }),
      Animated.spring(translateY, {
        toValue: 0,
        delay: index * 120,
        useNativeDriver: true,
        damping: 12,
      }),
    ]).start();
  }, []);

  return (
    <Animated.View
      style={[
        styles.card,
        { opacity, transform: [{ translateY }] },
      ]}
    >
      <TouchableOpacity activeOpacity={0.85}>
        <AnimatedCircularProgress
          size={100}
          width={10}
          fill={item.progress}
          tintColor={item.color}
          backgroundColor="#e0e0e0"
          rotation={220}
          arcSweepAngle={280}
          lineCap="round"
        >
          {(fill: any) => (
            <Text style={[styles.progressText, { color: item.color }]}>
              {`${Math.round(fill)}%`}
            </Text>
          )}
        </AnimatedCircularProgress>
        <Text style={styles.habitTitle}>{item.title}</Text>
      </TouchableOpacity>
    </Animated.View>
  );
}

export default function HabitsScreen() {
  const navigation = useNavigation();

  // Floating Action Button animation
  const fabScale = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.spring(fabScale, {
      toValue: 1,
      useNativeDriver: true,
      friction: 6,
    }).start();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Your Habits</Text>

      <FlatList
        data={habits}
        renderItem={({ item, index }) => (
          <HabitCard item={item} index={index} />
        )}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={{ justifyContent: "space-between" }}
        contentContainerStyle={{ paddingBottom: 120 }}
        showsVerticalScrollIndicator={false}
      />

      {/* Floating Action Button */}
      <Animated.View
        style={[
          styles.fab,
          { transform: [{ scale: fabScale }] },
        ]}
      >
        <TouchableOpacity activeOpacity={0.8}>
          <Ionicons name="add" size={32} color="#fff" />
        </TouchableOpacity>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f9fafc",
    padding: 16,
  },
  header: {
    fontSize: 24,
    fontWeight: "700",
    marginBottom: 20,
    color: "#222",
  },
  card: {
    width: CARD_SIZE,
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 20,
    marginBottom: 20,
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 10,
    elevation: 4,
  },
  progressText: {
    fontSize: 16,
    fontWeight: "700",
  },
  habitTitle: {
    fontSize: 16,
    fontWeight: "600",
    marginTop: 12,
    color: "#333",
    textAlign: "center",
  },
  fab: {
    position: "absolute",
    bottom: 28,
    right: 24,
    backgroundColor: "#2e86de",
    width: 64,
    height: 64,
    borderRadius: 32,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 6 },
    shadowRadius: 8,
    elevation: 6,
  },
});
