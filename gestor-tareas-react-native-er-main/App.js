import React, { useState, useEffect } from 'react';
import { SafeAreaView, StyleSheet, Text, ScrollView, StatusBar } from 'react-native';

import { Header } from './src/components/Header';
import { TaskInput } from './src/components/TaskInput';
import { TaskItem } from './src/components/TaskItem';

export const App = () => {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    const initialTasks = [
      { id: '1', text: 'Ejemplo texto 1', completed: false },
      { id: '2', text: 'Ejemplo texto 2', completed: false },
      { id: '3', text: 'Ejemplo texto 3', completed: false },
    ];
    setTasks(initialTasks);
  }, []);

  const handleAddTask = (text) => {
    const newTask = {
      id: Date.now().toString(),
      text,
      completed: false,
    };
    setTasks([newTask, ...tasks]);
  };

  const handleToggleTask = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const handleDeleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const activeTasks = tasks.filter((t) => !t.completed);
  const completedTasks = tasks.filter((t) => t.completed);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
      <Header />
      
      <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
        <TaskInput onAddTask={handleAddTask} />

        <Text style={styles.sectionTitle}>Tareas en proceso ({activeTasks.length})</Text>
        {activeTasks.map((task) => (
          <TaskItem
            key={task.id}
            task={task}
            onToggleTask={handleToggleTask}
            onDeleteTask={handleDeleteTask}
          />
        ))}

        <Text style={[styles.sectionTitle, { marginTop: 16 }]}>
          Tareas completadas ({completedTasks.length})
        </Text>
        {completedTasks.map((task) => (
          <TaskItem
            key={task.id}
            task={task}
            onToggleTask={handleToggleTask}
            onDeleteTask={handleDeleteTask}
          />
        ))}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  scrollContainer: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: 12,
  },
});

export default App;