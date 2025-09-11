import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

export default function HomeScreen({ navigation }: Props) {
  const projects = ['ChatUI', 'Project2', 'Project3', 'Project4'] as const;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Mini Projects</Text>
      {projects.map(project => (
        <TouchableOpacity
          key={project}
          style={styles.button}
          onPress={() => navigation.navigate(project)}
        >
          <Text style={styles.buttonText}>{project}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
  title: { fontSize: 24, marginBottom: 20 },
  button: {
    backgroundColor: '#4f93ff',
    padding: 15,
    borderRadius: 10,
    marginVertical: 10,
    width: '80%',
    alignItems: 'center',
  },
  buttonText: { color: 'white', fontSize: 18 },
});
