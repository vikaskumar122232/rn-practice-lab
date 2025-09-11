import React, { useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import Animated, { useSharedValue, useAnimatedStyle, withSpring, withTiming } from 'react-native-reanimated';
import { Swipeable } from 'react-native-gesture-handler';
import { Message } from './ types';

interface Props {
  message: Message;
  onDelete: (id: string) => void;
  onReply: (id: string) => void;
  onReact: (id: string) => void;
}

export default function MessageBubble({ message, onDelete, onReply, onReact }: Props) {
  if (!message) return null;

  const translateY = useSharedValue(50);
  const opacity = useSharedValue(0);

  useEffect(() => {
    translateY.value = withSpring(0);
    opacity.value = withTiming(1);
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value }],
    opacity: opacity.value,
  }));

  const renderRightActions = () => (
    <TouchableOpacity onPress={() => onDelete(message.id)} style={styles.deleteButton}>
      <Text style={{ color: 'white' }}>Delete</Text>
    </TouchableOpacity>
  );

  return (
    <Swipeable renderRightActions={renderRightActions}>
      <Animated.View style={[styles.bubble, message.isOwn ? styles.ownBubble : styles.otherBubble, animatedStyle]}>
        <Text style={message.isOwn ? styles.ownText : styles.otherText}>{message.text}</Text>
        <View style={styles.actions}>
          <TouchableOpacity onPress={() => onReact(message.id)}>❤️</TouchableOpacity>
          <TouchableOpacity onPress={() => onReply(message.id)}>↩️</TouchableOpacity>
        </View>
        <Text style={styles.time}>{message.time}</Text>
      </Animated.View>
    </Swipeable>
  );
}

const styles = StyleSheet.create({
  bubble: { padding: 10, marginVertical: 4, borderRadius: 12, maxWidth: '80%' },
  ownBubble: { backgroundColor: '#4f93ff', alignSelf: 'flex-end' },
  otherBubble: { backgroundColor: '#eee', alignSelf: 'flex-start' },
  ownText: { color: '#fff', fontSize: 16 },
  otherText: { color: '#000', fontSize: 16 },
  time: { fontSize: 10, color: '#555', alignSelf: 'flex-end', marginTop: 4 },
  actions: { flexDirection: 'row', marginTop: 4, justifyContent: 'space-between', width: 60 },
  deleteButton: { backgroundColor: 'red', justifyContent: 'center', alignItems: 'center', width: 60, marginVertical: 4, borderRadius: 12 },
});
