import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { useEffect, useState } from 'react';
import { Button, FlatList, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

interface ItemProps {
  id: string
  name: string
  completed: boolean
}

const Item = ({id, name, completed, onToggle}: ItemProps & { onToggle: (id: string) => void }) => (
  <TouchableOpacity onPress={() => onToggle(id)}>
    <View>
      <Text style={[styles.name, { textDecorationLine: completed ? 'line-through' : 'none'}]}>{name}</Text>
    </View>
  </TouchableOpacity>
)



const STORAGE_KEY = 'TODO_LIST'


export default function App() {
  const [task, setTask] = useState<ItemProps[]>([])
  const [input, setInput] = useState('')


  useEffect(() => {
    (async () => {
      try {
        const json = await AsyncStorage.getItem(STORAGE_KEY)
        if (json) setTask(JSON.parse(json))
      } catch (e) {}
    })()
  }, [])
  
  useEffect(() => {
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(task))
  }, [task])
  

  const toggleTask = (id: string) => {
  setTask(prev =>
     prev.map(item => 
      item.id === id ? { ...item, completed: !item.completed } : item))
}


  const addItem = () => {
    if(input.trim()) {
      setTask(prev => [...prev, { id: Date.now().toString(), name: input.trim(), completed: false }])
      setInput('')
    }
  }

  

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Add items to your todo list!</Text>
      <TextInput 
      style={styles.input}
      placeholder='Enter task'
      value={input}
      onChangeText={setInput}
      />
      <Button title='Add Reminder' onPress={addItem} />
      <FlatList 
      data={task}
      renderItem={({item}) => <Item id={item.id} name={item.name} completed={item.completed} onToggle={toggleTask} />}
      keyExtractor={item => item.id}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#ccc'
  },

  input: {
    marginTop: 20,
    paddingBottom: 22,
  },


  name: {
    paddingTop: 12,
    fontSize: 20,
    fontWeight: 'condensedBold',
    width: '100%',
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    textDecorationColor: 'red'
    
  },

  title: {
    marginTop: 80,
    fontSize: 16,
    fontWeight: 'bold'
  }
})
