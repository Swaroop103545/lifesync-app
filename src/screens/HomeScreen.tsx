import React, { useContext, useEffect, useRef } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  FlatList,
  TouchableOpacity,
  Animated,
  Dimensions,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { ThemeContext } from "../themes/ThemeContext";

const { width } = Dimensions.get("window");

const today = new Date().toLocaleDateString("en-US", {
  weekday: "long",
  month: "long",
  day: "numeric",
});

const tasks = [
  { id: "1", title: "Finish React Native App", completed: false },
  { id: "2", title: "Read 20 pages", completed: true },
  { id: "3", title: "Meditation", completed: false },
];

const habits = [
  { id: "1", title: "Workout", streak: 5 },
  { id: "2", title: "Drink Water", streak: 8 },
  { id: "3", title: "Read Book", streak: 4 },
];

const weeklyTasks = [3, 5, 2, 4, 6, 1, 3];
const habitStreaks = [5, 6, 7, 4, 5, 6, 7];
const moodScores = [2, 3, 4, 3, 5, 4, 4];

export default function HomeScreen() {
  const { theme, isDark, toggleTheme } = useContext(ThemeContext);

  const taskAnim = useRef(weeklyTasks.map(() => new Animated.Value(0))).current;
  const habitAnim = useRef(habitStreaks.map(() => new Animated.Value(0))).current;
  const moodAnim = useRef(moodScores.map(() => new Animated.Value(0))).current;

  useEffect(() => {
    weeklyTasks.forEach((val, i) => {
      Animated.timing(taskAnim[i], { toValue: val, duration: 800, useNativeDriver: false }).start();
    });
    habitStreaks.forEach((val, i) => {
      Animated.timing(habitAnim[i], { toValue: val, duration: 800, useNativeDriver: false }).start();
    });
    moodScores.forEach((val, i) => {
      Animated.timing(moodAnim[i], { toValue: val, duration: 800, useNativeDriver: false }).start();
    });
  }, []);

  const renderBarChart = (data: Animated.Value[], color: string, max: number) => (
    <View style={styles.chartRow}>
      {data.map((val, i) => (
        <Animated.View
          key={i}
          style={[
            styles.bar,
            {
              height: val.interpolate({ inputRange: [0, max], outputRange: [0, 120], extrapolate: "clamp" }),
              backgroundColor: color,
            },
          ]}
        />
      ))}
    </View>
  );

  const renderTask = ({ item }: any) => (
    <TouchableOpacity style={[styles.taskCard, { backgroundColor: theme.card }]} activeOpacity={0.8}>
      <View style={[styles.taskCheckbox, { backgroundColor: item.completed ? theme.success : theme.muted }]}>
        {item.completed && <Ionicons name="checkmark" size={16} color={theme.card} />}
      </View>
      <Text
        style={[
          styles.taskText,
          { color: item.completed ? theme.placeholder : theme.text, textDecorationLine: item.completed ? "line-through" : "none" },
        ]}
      >
        {item.title}
      </Text>
    </TouchableOpacity>
  );

  const renderHabit = ({ item }: any) => (
    <View style={[styles.habitCard, { backgroundColor: theme.card }]}>
      <View style={[styles.habitIcon, { backgroundColor: theme.muted }]}>
        <Ionicons name="leaf" size={24} color={theme.success} />
      </View>
      <Text style={[styles.habitText, { color: theme.text }]}>{item.title}</Text>
      <View style={styles.habitStreakRow}>
        <Ionicons name="flame" size={16} color={theme.warning} />
        <Text style={[styles.habitStreak, { color: theme.secondaryText }]}>{item.streak}d streak</Text>
      </View>
    </View>
  );

  return (
    <ScrollView style={[styles.container, { backgroundColor: theme.background }]}>
      {/* Header with Theme Switch */}
      <View style={styles.header}>
        <View>
          <Text style={[styles.greeting, { color: theme.text }]}>Good Morning, Swaroop 🌞</Text>
          <Text style={[styles.date, { color: theme.secondaryText }]}>{today}</Text>
        </View>
      </View>

      {/* Quick Stats */}
      <View style={[styles.statsCard, { backgroundColor: theme.card }]}>
        <Text style={[styles.statsTitle, { color: theme.text }]}>Quick Stats</Text>
        <View style={styles.statsRow}>
          <View style={styles.statBox}>
            <Ionicons name="checkmark-done" size={26} color={theme.primary} />
            <Text style={[styles.statValue, { color: theme.text }]}>3</Text>
            <Text style={[styles.statLabel, { color: theme.secondaryText }]}>Tasks Today</Text>
          </View>
          <View style={styles.statBox}>
            <Ionicons name="leaf" size={26} color={theme.success} />
            <Text style={[styles.statValue, { color: theme.text }]}>5</Text>
            <Text style={[styles.statLabel, { color: theme.secondaryText }]}>Day Streak</Text>
          </View>
          <View style={styles.statBox}>
            <Ionicons name="happy" size={26} color={theme.warning} />
            <Text style={[styles.statValue, { color: theme.text }]}>😊</Text>
            <Text style={[styles.statLabel, { color: theme.secondaryText }]}>Last Mood</Text>
          </View>
        </View>
      </View>

      {/* Charts */}
      <View style={[styles.card, { backgroundColor: theme.card }]}>
        <Text style={[styles.cardTitle, { color: theme.text }]}>Tasks Completed (Weekly)</Text>
        {renderBarChart(taskAnim, theme.primary, 7)}
      </View>

      <View style={[styles.card, { backgroundColor: theme.card }]}>
        <Text style={[styles.cardTitle, { color: theme.text }]}>Habit Streaks</Text>
        {renderBarChart(habitAnim, theme.success, 7)}
      </View>

      <View style={[styles.card, { backgroundColor: theme.card }]}>
        <Text style={[styles.cardTitle, { color: theme.text }]}>Mood This Week</Text>
        {renderBarChart(moodAnim, theme.warning, 5)}
      </View>

      {/* Today’s Tasks */}
      <Text style={[styles.sectionTitle, { color: theme.text }]}>Today’s Tasks</Text>
      <FlatList data={tasks} renderItem={renderTask} keyExtractor={(item) => item.id} style={{ marginBottom: 20 }} />

      {/* Habits */}
      <Text style={[styles.sectionTitle, { color: theme.text }]}>Your Habits</Text>
      <FlatList
        data={habits}
        renderItem={renderHabit}
        keyExtractor={(item) => item.id}
        horizontal
        showsHorizontalScrollIndicator={false}
        style={{ marginBottom: 30 }}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  header: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 10 },
  greeting: { fontSize: 24, fontWeight: "bold", marginBottom: 5 },
  date: { fontSize: 16, marginBottom: 0 },

  themeSwitch: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
  },

  statsCard: {
    padding: 15,
    borderRadius: 12,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
    marginBottom: 20,
  },
  statsTitle: { fontSize: 18, fontWeight: "600", marginBottom: 10 },
  statsRow: { flexDirection: "row", justifyContent: "space-between" },
  statBox: { alignItems: "center", flex: 1 },
  statValue: { fontSize: 20, fontWeight: "bold", marginTop: 5 },
  statLabel: { fontSize: 14 },

  card: {
    padding: 16,
    borderRadius: 16,
    marginBottom: 20,
    elevation: 3,
  },
  cardTitle: { fontSize: 18, fontWeight: "600", marginBottom: 12 },
  chartRow: { flexDirection: "row", alignItems: "flex-end", justifyContent: "space-between", height: 130, paddingHorizontal: 4 },
  bar: { width: (width - 64) / 12, borderRadius: 6 },

  sectionTitle: { fontSize: 18, fontWeight: "600", marginBottom: 10 },

  taskCard: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderRadius: 16,
    marginBottom: 10,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 6,
    elevation: 2,
  },
  taskCheckbox: { width: 24, height: 24, borderRadius: 6, justifyContent: "center", alignItems: "center", marginRight: 12 },
  taskText: { fontSize: 16, fontWeight: "500" },

  habitCard: { padding: 16, borderRadius: 20, width: 140, alignItems: "center", marginRight: 14, shadowColor: "#000", shadowOpacity: 0.05, shadowOffset: { width: 0, height: 4 }, shadowRadius: 6, elevation: 3 },
  habitIcon: { width: 48, height: 48, borderRadius: 24, justifyContent: "center", alignItems: "center", marginBottom: 10 },
  habitText: { fontSize: 16, fontWeight: "600", marginBottom: 6, textAlign: "center" },
  habitStreakRow: { flexDirection: "row", alignItems: "center" },
  habitStreak: { fontSize: 12, marginLeft: 4 },
});
