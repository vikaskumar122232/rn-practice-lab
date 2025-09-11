import React, { useState, useRef, useEffect } from 'react';
import { View, TextInput, Button, FlatList, StyleSheet, KeyboardAvoidingView } from 'react-native';
import MessageBubble from './MessageBubble';
import { Message } from './ types';

export default function ChatScreen() {
  const [messages, setMessages] = useState<Message[]>([
    { id: '1', text: 'Hello!', time: '10:00 AM', isOwn: false },
    { id: '2', text: 'Hi there!', time: '10:01 AM', isOwn: true },
  ]);

  const [input, setInput] = useState('');
  const flatListRef = useRef<FlatList<Message>>(null);

  const sendMessage = () => {
    if (!input.trim()) return;

    const newMessage: Message = {
      id: Math.random().toString(),
      text: input,
      time: new Date().toLocaleTimeString(),
      isOwn: true,
    };

    setMessages(prev => [...prev, newMessage]);
    setInput('');
  };

  const deleteMessage = (id: string) => setMessages(prev => prev.filter(m => m.id !== id));
  const replyMessage = (id: string) => alert(`Reply to ${id}`);
  const reactMessage = (id: string) => alert(`React to ${id}`);

  useEffect(() => {
    flatListRef.current?.scrollToEnd({ animated: true });
  }, [messages]);

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior="padding">
      <FlatList
        ref={flatListRef}
        data={messages}
        renderItem={({ item }) => (
          <MessageBubble
            message={item}
            onDelete={deleteMessage}
            onReply={replyMessage}
            onReact={reactMessage}
          />
        )}
        keyExtractor={item => item.id}
        inverted
        initialNumToRender={20}
        maxToRenderPerBatch={20}
        windowSize={5}
      />

      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Type a message..."
          value={input}
          onChangeText={setInput}
        />
        <Button title="Send" onPress={sendMessage} />
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  inputContainer: { flexDirection: 'row', padding: 10, borderTopWidth: 1, borderColor: '#ddd' },
  input: { flex: 1, borderWidth: 1, borderColor: '#ccc', borderRadius: 20, paddingHorizontal: 10, marginRight: 10 },
});
