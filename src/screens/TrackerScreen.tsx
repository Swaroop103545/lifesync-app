import React, { useContext, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { ThemeContext } from "../themes/ThemeContext";

const TABS = [
  { key: "mood", label: "Mood 😊" },
  { key: "time", label: "Time ⏳" },
  { key: "wellness", label: "Wellness 💧" },
];

const TrackerScreen = () => {
  const { theme } = useContext(ThemeContext);
  const [activeTab, setActiveTab] = useState("mood");

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      {/* Header Tabs */}
      <View style={[styles.tabBar, { backgroundColor: theme.card }]}>
        {TABS.map((tab) => (
          <TouchableOpacity
            key={tab.key}
            onPress={() => setActiveTab(tab.key)}
            style={[
              styles.tabButton,
              {
                backgroundColor:
                  activeTab === tab.key ? theme.primary : theme.muted,
              },
            ]}
          >
            <Text
              style={[
                styles.tabLabel,
                {
                  color: activeTab === tab.key ? "#fff" : theme.text,
                },
              ]}
            >
              {tab.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Content */}
      <ScrollView contentContainerStyle={{ paddingBottom: 120 }} style={{ flex: 1 }}>
        {activeTab === "mood" && (
          <View>
            <View style={[styles.card, { backgroundColor: theme.card }]}>
              <Text style={[styles.cardTitle, { color: theme.text }]}>
                How do you feel?
              </Text>
              <View style={styles.emojiRow}>
                {["😢", "😐", "🙂", "😄", "🤩"].map((emoji, idx) => (
                  <TouchableOpacity
                    key={idx}
                    style={[styles.emojiButton, { backgroundColor: theme.muted }]}
                  >
                    <Text style={styles.emoji}>{emoji}</Text>
                  </TouchableOpacity>
                ))}
              </View>
              <TouchableOpacity style={styles.noteButton}>
                <Ionicons name="create-outline" size={18} color={theme.secondaryText} />
                <Text style={[styles.noteText, { color: theme.secondaryText }]}>
                  Add a note
                </Text>
              </TouchableOpacity>
            </View>

            <View style={[styles.card, { backgroundColor: theme.card }]}>
              <Text style={[styles.cardTitle, { color: theme.text }]}>
                Mood History
              </Text>
              <View
                style={[
                  styles.chartPlaceholder,
                  { borderColor: theme.muted, backgroundColor: theme.background },
                ]}
              >
                <Text style={[styles.placeholderText, { color: theme.placeholder }]}>
                  📊 Mood Chart
                </Text>
              </View>
            </View>
          </View>
        )}

        {activeTab === "time" && (
          <View>
            <View style={[styles.card, { backgroundColor: theme.card }]}>
              <Text style={[styles.cardTitle, { color: theme.text }]}>
                Work Timer
              </Text>
              <TouchableOpacity style={[styles.button, { backgroundColor: theme.success }]}>
                <Text style={styles.buttonText}>Start Timer ⏱</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.button, { backgroundColor: theme.danger }]}>
                <Text style={styles.buttonText}>Stop Timer</Text>
              </TouchableOpacity>
            </View>

            <View style={[styles.card, { backgroundColor: theme.card }]}>
              <Text style={[styles.cardTitle, { color: theme.text }]}>
                Weekly Report
              </Text>
              <View
                style={[
                  styles.chartPlaceholder,
                  { borderColor: theme.muted, backgroundColor: theme.background },
                ]}
              >
                <Text style={[styles.placeholderText, { color: theme.placeholder }]}>
                  📈 Hours Chart
                </Text>
              </View>
            </View>
          </View>
        )}

        {activeTab === "wellness" && (
          <View>
            <View style={[styles.card, { backgroundColor: theme.card }]}>
              <Text style={[styles.cardTitle, { color: theme.text }]}>
                Water Intake
              </Text>
              <View style={styles.rowBetween}>
                <Text style={[styles.normalText, { color: theme.text }]}>
                  Today: 5 cups
                </Text>
                <TouchableOpacity style={[styles.button, { backgroundColor: theme.primary, paddingHorizontal: 20 }]}>
                  <Text style={styles.buttonText}>+ Cup</Text>
                </TouchableOpacity>
              </View>
            </View>

            <View style={[styles.card, { backgroundColor: theme.card }]}>
              <Text style={[styles.cardTitle, { color: theme.text }]}>
                Sleep Hours
              </Text>
              <Text style={[styles.normalText, { color: theme.text }]}>
                Last night: 7.5 hrs 😴
              </Text>
            </View>

            <View style={[styles.card, { backgroundColor: theme.card }]}>
              <Text style={[styles.cardTitle, { color: theme.text }]}>
                Steps
              </Text>
              <Text style={[styles.normalText, { color: theme.text }]}>
                Today: 4,320 👣
              </Text>
            </View>
          </View>
        )}
      </ScrollView>

      {/* Floating Action Button */}
      <TouchableOpacity style={[styles.fab, { backgroundColor: theme.primary }]}>
        <Ionicons name="add" size={28} color="#fff" />
      </TouchableOpacity>
    </View>
  );
};

export default TrackerScreen;

const styles = StyleSheet.create({
  container: { flex: 1 },
  tabBar: {
    flexDirection: "row",
    justifyContent: "space-around",
    paddingVertical: 12,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
    marginHorizontal: 8,
    marginTop: 12,
  },
  tabButton: {
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 20,
  },
  tabLabel: { fontSize: 14, fontWeight: "600" },
  scroll: { flex: 1, padding: 16 },
  card: {
    borderRadius: 20,
    padding: 20,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 8,
    elevation: 4,
  },
  cardTitle: { fontSize: 18, fontWeight: "700", marginBottom: 16 },
  emojiRow: { flexDirection: "row", justifyContent: "space-between", marginBottom: 12 },
  emojiButton: { padding: 10, borderRadius: 12 },
  emoji: { fontSize: 32 },
  noteButton: { flexDirection: "row", alignItems: "center", marginTop: 8 },
  noteText: { marginLeft: 6, fontWeight: "500" },
  chartPlaceholder: {
    height: 140,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderStyle: "dashed",
    borderRadius: 16,
  },
  placeholderText: {},
  button: {
    paddingVertical: 14,
    borderRadius: 14,
    marginTop: 10,
    alignItems: "center",
  },
  rowBetween: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  normalText: { fontSize: 15 },
  fab: {
    position: "absolute",
    bottom: 25,
    right: 25,
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 8,
    elevation: 5,
  },
});
