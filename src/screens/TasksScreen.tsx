import React, { useMemo, useState } from 'react'
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native'
import { useDispatch, useSelector } from 'react-redux'
import { RootState } from '../store/store'
import { addTask, deleteTask, toggleTask } from '../store/slices/taskSlice'
import { CustomModal, PrimaryButton, TextInputField } from '../components/common'
import Colors from '../utils/colors'
import Spacing from '../utils/spacing'
import Typography from '../utils/typography'

const TasksScreen = () => {
  const dispatch = useDispatch()
  const tasks = useSelector((state: RootState) => state.tasks.tasks)

  const [isModalVisible, setIsModalVisible] = useState(false)
  const [taskTitle, setTaskTitle] = useState('')
  const [touched, setTouched] = useState(false)

  const error = useMemo(() => {
    if (!touched) return undefined
    return taskTitle.trim().length === 0 ? 'Please enter a task title' : undefined
  }, [taskTitle, touched])

  const handleAddPress = () => {
    setTaskTitle('')
    setTouched(false)
    setIsModalVisible(true)
  }

  const handleConfirmAdd = () => {
    setTouched(true)
    if (taskTitle.trim().length === 0) return
    dispatch(addTask(taskTitle.trim()))
    setIsModalVisible(false)
    setTaskTitle('')
  }

  const handleCancel = () => {
    setIsModalVisible(false)
  }

  const renderItem = ({ item }: any) => {
    return (
      <View style={styles.itemContainer}>
        <TouchableOpacity onPress={() => dispatch(toggleTask(item.id))} style={styles.checkbox}>
          <View style={[styles.checkboxInner, item.done && styles.checkboxChecked]} />
        </TouchableOpacity>
        <Text style={[styles.itemText, item.done && styles.itemTextDone]}>{item.title}</Text>
        <TouchableOpacity onPress={() => dispatch(deleteTask(item.id))}>
          <Text style={styles.deleteText}>Delete</Text>
        </TouchableOpacity>
      </View>
    )
  }

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Tasks</Text>
      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        ListEmptyComponent={<Text style={styles.empty}>No tasks yet. Add one!</Text>}
        contentContainerStyle={tasks.length === 0 ? styles.emptyContainer : undefined}
      />
      <PrimaryButton title="Add Task" onPress={handleAddPress} style={styles.addButton} />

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
      </CustomModal>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    padding: Spacing.lg,
  },
  header: {
    fontSize: Typography.fontSizeXL,
    fontWeight: Typography.fontWeightBold,
    color: Colors.textPrimary,
    marginBottom: Spacing.lg,
  },
  addButton: {
    marginTop: Spacing.lg,
  },
  itemContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Spacing.sm,
  },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: Spacing.md,
  },
  checkboxInner: {
    width: 12,
    height: 12,
    borderRadius: 3,
  },
  checkboxChecked: {
    backgroundColor: Colors.primary,
  },
  itemText: {
    flex: 1,
    fontSize: Typography.fontSizeMD,
    color: Colors.textPrimary,
  },
  itemTextDone: {
    textDecorationLine: 'line-through',
    color: Colors.gray,
  },
  deleteText: {
    color: Colors.danger,
    fontSize: Typography.fontSizeSM,
  },
  separator: {
    height: 1,
    backgroundColor: Colors.grayLight,
  },
  empty: {
    color: Colors.textSecondary,
    textAlign: 'center',
    marginTop: Spacing.xl,
  },
  emptyContainer: {
    flexGrow: 1,
    justifyContent: 'center',
  },
})

export default TasksScreen