import React, { useState } from 'react'
import {
  View,
  Text,
  TextInput,
  FlatList,
  Button,
  StyleSheet,
  ActivityIndicator,
  Alert,
} from 'react-native'

import {
  useGetTodosQuery,
  useAddTodoMutation,
  useUpdateTodoMutation,
  useDeleteTodoMutation,
} from '../services/todoApi'

import TodoItem from '../components/TodoItem'

const TodoScreen = ({ filter }) => {
  const { data = [], error, isLoading } = useGetTodosQuery()

  const [addTodo] = useAddTodoMutation()
  const [updateTodo] = useUpdateTodoMutation()
  const [deleteTodo] = useDeleteTodoMutation()

  const [text, setText] = useState('')

  const handleAdd = () => {
    if (!text.trim()) {
      Alert.alert('Please enter a todo')
      return
    }
    addTodo({
      title: text,
      completed: false,
      userId: 1,
    })
    setText('')
  }

  const handleToggle = (item) => {
    updateTodo({
      id: item.id,
      title: item.title,
      completed: !item.completed,
      userId: item.userId,
    })
  }

  const handleDelete = (id) => {
    deleteTodo(id)
  }

  if (isLoading) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator size="large" />
      </View>
    )
  }

  if (error) {
    return (
      <View style={styles.loader}>
        <Text>Error fetching todos</Text>
      </View>
    )
  }

  // Apply filter
  const filteredData = data.filter((item) => {
    if (filter === 'completed') return item.completed
    if (filter === 'pending') return !item.completed
    return true
  })

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Todo CRUD App</Text>

      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          placeholder="Enter todo..."
          value={text}
          onChangeText={setText}
        />
        <Button title="Add" onPress={handleAdd} />
      </View>

      <FlatList
        data={filteredData}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <TodoItem
            item={item}
            onToggle={handleToggle}
            onDelete={handleDelete}
          />
        )}
      />
    </View>
  )
}

export default TodoScreen

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    marginTop: 40,
  },
  heading: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  inputRow: {
    flexDirection: 'row',
    marginBottom: 15,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ccc',
    marginRight: 10,
    paddingHorizontal: 10,
    borderRadius: 5,
  },
  loader: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
})