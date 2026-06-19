import React, { useState } from 'react';
import {
  View,
  TextInput,
  TouchableOpacity,
  Text,
  StyleSheet,
} from 'react-native';

export const TaskInput = ({ onAddTask }) => {
  const [text, setText] = useState('');

  const handlePress = () => {
    if (text.trim().length === 0) {
      alert('Por favor, escriba una descripción válida para la tarea.');
      return;
    }

    onAddTask(text);
    setText('');
  };

  return (
    <View style={styles.inputCard}>
      <TextInput
        multiline
        onChangeText={setText}
        value={text}
        placeholder="Enter new task description..."
        placeholderTextColor="#94A3B8"
        style={styles.input}
      />

      <TouchableOpacity
        activeOpacity={0.8}
        onPress={handlePress}
        style={styles.button}
      >
        <Text style={styles.buttonText}>+ Add</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  inputCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  input: {
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    color: '#334155',
    textAlignVertical: 'top',
    minHeight: 60,
    marginBottom: 12,
  },
  button: {
    backgroundColor: '#1D4ED8',
    borderRadius: 8,
    paddingVertical: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});

