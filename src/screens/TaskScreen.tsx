import React, { useEffect, useMemo, useRef, useState, useContext } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Dimensions,
  Animated,
  Pressable,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { PanGestureHandler, GestureHandlerRootView } from "react-native-gesture-handler";
import { ThemeContext } from "../themes/ThemeContext";

import { CustomModal, TextInputField } from "../components/common";
import DateTimePickerModal from "react-native-modal-datetime-picker";
import { useDispatch } from "react-redux";
import { addTask } from "../store/slices/taskSlice";

const { width } = Dimensions.get("window");
const TABS = ["Today", "Upcoming", "Completed", "Calendar"] as const;
type TabKey = typeof TABS[number];

type Subtask = { id: string; title: string; done: boolean };
type Attachment = { id: string; name: string; type: "image" | "pdf" | "link" };

export type Task = {
  id: string;
  title: string;
  description?: string;
  priority: "High" | "Medium" | "Low";
  dueTime?: string;
  dueDate?: string;
  category?: string;
  subtasks?: Subtask[];
  attachments?: Attachment[];
  status?: "pending" | "completed";
};

type Props = {
  navigation?: any;
  onOpenTaskDetail?: (task: Task) => void;
  onDeleteTask?: (taskId: string) => void;
  onCompleteTask?: (taskId: string) => void;
  data?: Task[];
};

const SAMPLE_TASKS: Task[] = [
  {
    id: "1",
    title: "Design landing screen",
    priority: "High",
    dueTime: "10:00 AM",
    dueDate: "2025-08-18",
    category: "Work",
    status: "pending",
  },
  {
    id: "2",
    title: "Grocery run",
    priority: "Medium",
    dueTime: "2:00 PM",
    dueDate: "2025-08-18",
    category: "Personal",
    status: "pending",
  },
  {
    id: "3",
    title: "Workout – Upper body",
    priority: "Low",
    dueTime: "6:30 PM",
    dueDate: "2025-08-18",
    category: "Health",
    status: "pending",
  },
  {
    id: "4",
    title: "Write monthly report",
    priority: "High",
    dueTime: "Tomorrow",
    dueDate: "2025-08-19",
    category: "Work",
    status: "pending",
  },
  {
    id: "5",
    title: "Pay electricity bill",
    priority: "Medium",
    dueTime: "—",
    dueDate: "2025-08-20",
    category: "Home",
    status: "completed",
  },
];

export default function TasksScreen({
  navigation,
  onOpenTaskDetail,
  onDeleteTask,
  onCompleteTask,
  data,
}: Props) {
  const { theme } = useContext(ThemeContext);

  const dispatch = useDispatch()

  const [activeTab, setActiveTab] = useState<TabKey>("Today");
  const [tasks, setTasks] = useState<Task[]>(data ?? SAMPLE_TASKS);
  const [isModalVisible, setIsModalVisible] = useState<boolean>(false);
  const [taskTitle, setTaskTitle] = useState<string>('')
  const [touched, setTouched] = useState<boolean>(false)
  const [dueDate, setDueDate] = useState<string>("")
  const [dueTime, setDueTime] = useState<string>("")
  const [category, setCategory] = useState<string>("")
  const [priority, setPriority] = useState<Task["priority"]>("Medium")
  const [isDatePickerVisible, setDatePickerVisible] = useState<boolean>(false)
  const [isTimePickerVisible, setTimePickerVisible] = useState<boolean>(false)

  const underlineX = useRef(new Animated.Value(0)).current;
  const tabWidth = width / TABS.length;

  const handleAddPress = () => {
    setTaskTitle('')
    setTouched(false)
    setDueDate('')
    setDueTime('')
    setCategory('')
    setPriority('Medium')
    setIsModalVisible(true)
  }

  const handleConfirmAdd = () => {
    setTouched(true)
    if (taskTitle.trim().length === 0) return
    const newTask: Task = {
      id: Date.now().toString(),
      title: taskTitle.trim(),
      priority,
      dueTime: dueTime.trim() || undefined,
      dueDate: dueDate.trim() || undefined,
      category: category.trim() || undefined,
      status: "pending",
    }
    setTasks((prev) => [newTask, ...prev])
    try { dispatch(addTask(taskTitle.trim())) } catch {}
    setIsModalVisible(false)
    setTaskTitle('')
  }

  const handleCancel = () => {
    setIsModalVisible(false)
  }

  const formatDate = (d: Date) => {
    const dd = String(d.getDate()).padStart(2, '0')
    const mm = String(d.getMonth() + 1).padStart(2, '0')
    const yyyy = d.getFullYear()
    return `${dd}-${mm}-${yyyy}`
  }

  const formatTime = (d: Date) => {
    const hh = String(d.getHours()).padStart(2, '0')
    const min = String(d.getMinutes()).padStart(2, '0')
    return `${hh}:${min}`
  }

  const onConfirmDate = (date: Date) => {
    setDueDate(formatDate(date))
    setDatePickerVisible(false)
  }

  const onConfirmTime = (date: Date) => {
    setDueTime(formatTime(date))
    setTimePickerVisible(false)
  }

  const onCancelPicker = () => {
    setDatePickerVisible(false)
    setTimePickerVisible(false)
  }

  useEffect(() => {
    const idx = TABS.indexOf(activeTab);
    Animated.spring(underlineX, {
      toValue: idx * tabWidth,
      useNativeDriver: true,
    }).start();
  }, [activeTab, tabWidth]);

  const filtered = useMemo(() => {
    switch (activeTab) {
      case "Today":
        return tasks.filter((t) => t.status !== "completed");
      case "Upcoming":
        return tasks.filter((t) => t.status !== "completed").slice(1);
      case "Completed":
        return tasks.filter((t) => t.status === "completed");
      case "Calendar":
        return tasks;
    }
  }, [activeTab, tasks]);

  const handleOpenDetail = (task: Task) => {
    if (onOpenTaskDetail) return onOpenTaskDetail(task);
    navigation?.navigate?.("TaskDetail", { task });
  };

  const handleComplete = (taskId: string) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === taskId ? { ...t, status: "completed" } : t))
    );
    onCompleteTask?.(taskId);
  };

  const handleDelete = (taskId: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== taskId));
    onDeleteTask?.(taskId);
  };

  const error = useMemo(() => {
    if (!touched) return undefined
    return taskTitle.trim().length === 0 ? 'Please enter a task title' : undefined
  }, [taskTitle, touched])

  return (
    <GestureHandlerRootView style={{ flex: 1, backgroundColor: theme.background }}>
      <View style={[styles.container, { backgroundColor: theme.background }]}>
        <View style={styles.header}>
          <Text style={[styles.headerTitle, { color: theme.text }]}>Tasks</Text>
          <Ionicons name="search" size={22} color={theme.text} />
        </View>

        <View style={[styles.tabsRow, { borderColor: theme.muted }]}>
          {TABS.map((tab) => {
            const isActive = activeTab === tab;
            return (
              <Pressable
                key={tab}
                onPress={() => setActiveTab(tab)}
                style={styles.tabBtn}
              >
                <Text
                  style={[
                    styles.tabText,
                    { color: theme.secondaryText },
                    isActive && { color: theme.primary },
                  ]}
                >
                  {tab}
                </Text>
              </Pressable>
            );
          })}
          <Animated.View
            style={[
              styles.underline,
              {
                width: tabWidth,
                transform: [{ translateX: underlineX }],
                backgroundColor: theme.primary,
              },
            ]}
          />
        </View>

        <FlatList
          data={filtered}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ paddingVertical: 16 }}
          renderItem={({ item, index }) => (
            <TaskCard
              item={item}
              index={index}
              onPress={() => handleOpenDetail(item)}
              onComplete={() => handleComplete(item.id)}
              onDelete={() => handleDelete(item.id)}
              theme={theme}
            />
          )}
          ListEmptyComponent={
            <View style={styles.emptyWrap}>
              <Ionicons name="checkmark-done-circle" size={48} color={theme.muted} />
              <Text style={[styles.emptyText, { color: theme.muted }]}>
                No tasks here yet
              </Text>
            </View>
          }
        />

        <AddFab onPress={handleAddPress} theme={theme} />

        <CustomModal
          visible={isModalVisible}
          title="Add Task"
          confirmText="Add"
          cancelText="Cancel"
          onConfirm={handleConfirmAdd}
          onCancel={handleCancel}
        >
          <TextInputField
            label="Title"
            placeholder="Enter task title"
            value={taskTitle}
            onChangeText={setTaskTitle}
            onBlur={() => setTouched(true)}
            autoFocus
            error={error}
            touched={touched}
          />
          <Pressable onPress={() => setDatePickerVisible(true)}>
            <TextInputField
              label="Date"
              placeholder="DD-MM-YYYY"
              value={dueDate}
              editable={false}
            />
          </Pressable>
          <Pressable onPress={() => setTimePickerVisible(true)}>
            <TextInputField
              label="Time"
              placeholder="HH:MM"
              value={dueTime}
              editable={false}
            />
          </Pressable>
          <TextInputField
            label="Category"
            placeholder="e.g., Work, Personal"
            value={category}
            onChangeText={setCategory}
          />
          <View style={{ marginBottom: 16 }}>
            <Text style={{ fontSize: 14, fontWeight: "600", marginBottom: 8 }}>Priority</Text>
            <View style={{ flexDirection: "row", gap: 8 }}>
              {(["High", "Medium", "Low"] as Task["priority"][]).map((p) => (
                <Pressable
                  key={p}
                  onPress={() => setPriority(p)}
                  style={{
                    paddingHorizontal: 12,
                    paddingVertical: 8,
                    borderRadius: 10,
                    borderWidth: 1,
                    borderColor: priority === p ? "#4A90E2" : "#E0E0E0",
                    backgroundColor: priority === p ? "#D6E9FA" : "#FFFFFF",
                  }}
                >
                  <Text style={{ fontWeight: "700", color: priority === p ? "#357ABD" : "#4A4A4A" }}>{p}</Text>
                </Pressable>
              ))}
            </View>
          </View>
        </CustomModal>

        <DateTimePickerModal
          isVisible={isDatePickerVisible}
          mode="date"
          onConfirm={onConfirmDate}
          onCancel={onCancelPicker}
        />
        <DateTimePickerModal
          isVisible={isTimePickerVisible}
          mode="time"
          onConfirm={onConfirmTime}
          onCancel={onCancelPicker}
          is24Hour
        />
      </View>
    </GestureHandlerRootView>
  );
}

function TaskCard({
  item,
  index,
  onPress,
  onComplete,
  onDelete,
  theme,
}: {
  item: Task;
  index: number;
  onPress: () => void;
  onComplete: () => void;
  onDelete: () => void;
  theme: any;
}) {
  const translateX = useRef(new Animated.Value(0)).current;
  const mountY = useRef(new Animated.Value(12)).current;
  const mountOpacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(mountY, { toValue: 0, duration: 260, delay: index * 40, useNativeDriver: true }),
      Animated.timing(mountOpacity, { toValue: 1, duration: 260, delay: index * 40, useNativeDriver: true }),
    ]).start();
  }, [index]);

  const onGestureEvent = Animated.event(
    [{ nativeEvent: { translationX: translateX } }],
    { useNativeDriver: true }
  );

  const handleEnd = ({ nativeEvent }: any) => {
    const tx = nativeEvent.translationX as number;
    if (tx < -120) {
      Animated.timing(translateX, { toValue: -width, duration: 200, useNativeDriver: true }).start(() => {
        onDelete();
      });
    } else if (tx < -60) {
      Animated.spring(translateX, { toValue: -80, useNativeDriver: true }).start();
    } else if (tx > 80) {
      Animated.timing(translateX, { toValue: width, duration: 200, useNativeDriver: true }).start(() => {
        onComplete();
      });
    } else {
      Animated.spring(translateX, { toValue: 0, useNativeDriver: true }).start();
    }
  };

  const priorityColor = getPriorityColor(item.priority);

  return (
    <View style={styles.swipeWrapper}>
      <View style={styles.behindRow}>
        <View style={[styles.leftAction, { backgroundColor: theme.success }]}>
          <Ionicons name="checkmark-done" size={20} color="#fff" />
          <Text style={styles.actionText}>Complete</Text>
        </View>
        <View style={[styles.rightAction, { backgroundColor: theme.danger }]}>
          <Ionicons name="trash" size={20} color="#fff" />
          <Text style={styles.actionText}>Delete</Text>
        </View>
      </View>

      <PanGestureHandler onGestureEvent={onGestureEvent} onEnded={handleEnd}>
        <Animated.View
          style={[
            styles.taskCard,
            { backgroundColor: theme.card, transform: [{ translateX }, { translateY: mountY }], opacity: mountOpacity },
          ]}
        >
          <Pressable onPress={onPress} android_ripple={{ color: theme.ripple }} style={{ borderRadius: 16 }}>
            <View style={styles.taskTopRow}>
              <View style={styles.titleRow}>
                <View style={[styles.priorityDot, { backgroundColor: priorityColor }]} />
                <Text style={[styles.taskTitle, { color: theme.text }]} numberOfLines={1}>
                  {item.title}
                </Text>
              </View>
              {!!item.dueTime && <Text style={[styles.taskTime, { color: theme.secondaryText }]}>⏰ {item.dueTime}</Text>}
            </View>

            <View style={styles.metaRow}>
              {item.category && (
                <View style={[styles.chip, { backgroundColor: theme.chipBg }]}>
                  <Ionicons name="pricetag" size={12} color={theme.primary} />
                  <Text style={[styles.chipText, { color: theme.primary }]}>{item.category}</Text>
                </View>
              )}
              {item.dueDate && (
                <View style={[styles.chip, { backgroundColor: theme.chipBg }]}>
                  <Ionicons name="calendar" size={12} color={theme.primary} />
                  <Text style={[styles.chipText, { color: theme.primary }]}>{item.dueDate}</Text>
                </View>
              )}
              <View style={[styles.chip, { backgroundColor: theme.chipBg }]}>
                <Text style={[styles.chipText, { color: priorityColor }]}>{item.priority}</Text>
              </View>
            </View>
          </Pressable>
        </Animated.View>
      </PanGestureHandler>
    </View>
  );
}

function AddFab({ onPress, theme }: { onPress: () => void; theme: any }) {
  const scale = useRef(new Animated.Value(1)).current;
  const pressIn = () => Animated.spring(scale, { toValue: 0.95, useNativeDriver: true }).start();
  const pressOut = () => Animated.spring(scale, { toValue: 1, friction: 4, useNativeDriver: true }).start();

  return (
    <Animated.View style={[styles.fabWrap, { transform: [{ scale }] }]}>
      <Pressable onPressIn={pressIn} onPressOut={pressOut} onPress={onPress} android_ripple={{ color: "rgba(255,255,255,0.25)", radius: 28 }} style={[styles.fab, { backgroundColor: theme.primary }]}>
        <Ionicons name="add" size={32} color="#fff" />
      </Pressable>
    </Animated.View>
  );
}

function getPriorityColor(priority: Task["priority"]) {
  switch (priority) {
    case "High":
      return "#ff3b30";
    case "Medium":
      return "#ff9f0a";
    default:
      return "#34c759";
  }
}

const styles = StyleSheet.create({
  container: { flex: 1 },

  header: {
    paddingTop: 12,
    paddingHorizontal: 16,
    paddingBottom: 8,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  headerTitle: { fontSize: 22, fontWeight: "700" },

  tabsRow: {
    flexDirection: "row",
    alignItems: "center",
    borderBottomWidth: 1,
    position: "relative",
  },
  tabBtn: { flex: 1, paddingVertical: 14, alignItems: "center" },
  tabText: { fontSize: 14, fontWeight: "600" },
  underline: {
    position: "absolute",
    bottom: 0,
    left: 0,
    height: 3,
    borderRadius: 3,
  },

  emptyWrap: { alignItems: "center", marginTop: 80, gap: 8 },
  emptyText: { fontSize: 14, fontWeight: "600" },

  swipeWrapper: { marginHorizontal: 16, marginVertical: 8 },
  behindRow: {
    ...StyleSheet.absoluteFillObject,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
  },
  leftAction: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 12,
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  rightAction: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 12,
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  actionText: { color: "#fff", fontWeight: "700", fontSize: 12 },

  taskCard: {
    borderRadius: 16,
    padding: 16,
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowOffset: { width: 0, height: 6 },
    shadowRadius: 10,
    elevation: 2,
  },
  taskTopRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  titleRow: { flexDirection: "row", alignItems: "center", gap: 8, flex: 1 },
  priorityDot: { width: 10, height: 10, borderRadius: 5 },
  taskTitle: { fontSize: 16, fontWeight: "700", flexShrink: 1 },
  taskTime: { fontSize: 12, fontWeight: "600" },

  metaRow: { flexDirection: "row", gap: 8, marginTop: 10, flexWrap: "wrap" },
  chip: { flexDirection: "row", alignItems: "center", gap: 6, borderRadius: 10, paddingHorizontal: 10, paddingVertical: 6 },
  chipText: { fontSize: 12, fontWeight: "700" },

  fabWrap: { position: "absolute", right: 22, bottom: 26, borderRadius: 28, overflow: "hidden" },
  fab: { width: 56, height: 56, borderRadius: 28, alignItems: "center", justifyContent: "center", elevation: 6, shadowColor: "#000", shadowOpacity: 0.2, shadowOffset: { width: 0, height: 6 }, shadowRadius: 8 },
});
