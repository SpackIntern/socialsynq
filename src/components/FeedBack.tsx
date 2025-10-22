import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';

const Feedback = () => {
  const [selectedOption, setSelectedOption] = useState<'design' | 'contents' | null>(null);
  const [suggestion, setSuggestion] = useState('');

  const handleSubmit = () => {
    console.log('Selected Option:', selectedOption);
    console.log('Suggestion:', suggestion);
    // Add your API call or state handling here
    console.log('Feedback submitted!');
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      style={styles.container}
    >
      <ScrollView contentContainerStyle={styles.scroll}>
        {/* Change Label */}
        <Text style={styles.label}>Change</Text>

        {/* Radio Buttons */}
        <View style={styles.radioContainer}>
          <TouchableOpacity
            style={styles.radioButton}
            onPress={() => setSelectedOption('design')}
          >
            <View style={[styles.radioCircle, selectedOption === 'design' && styles.radioSelected]} />
            <Text style={styles.radioText}>Design</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.radioButton}
            onPress={() => setSelectedOption('contents')}
          >
            <View style={[styles.radioCircle, selectedOption === 'contents' && styles.radioSelected]} />
            <Text style={styles.radioText}>Contents</Text>
          </TouchableOpacity>
        </View>

        {/* Suggestion Label */}
        <Text style={styles.label}>Suggestion</Text>

        {/* Text Box */}
        <TextInput
          style={styles.textInput}
          placeholder="Type your suggestion here..."
          value={suggestion}
          onChangeText={setSuggestion}
          multiline
        />

        {/* Submit Button */}
        <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
          <Text style={styles.submitText}>Submit</Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default Feedback;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f3f3f3',
  },
  scroll: {
    padding: 20,
    flexGrow: 1,
    justifyContent: 'space-between',
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    marginVertical: 10,
  },
  radioContainer: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  radioButton: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 20,
  },
  radioCircle: {
    height: 20,
    width: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#555',
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioSelected: {
    backgroundColor: '#555',
  },
  radioText: {
    marginLeft: 8,
    fontSize: 16,
  },
  textInput: {
    height: 120,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 10,
    backgroundColor: '#fff',
    textAlignVertical: 'top',
  },
  submitButton: {
    marginTop: 30,
    backgroundColor: '#007bff',
    paddingVertical: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  submitText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});
