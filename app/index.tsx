import { View, Text } from "react-native";
import { useState } from "react";
import ToDoList from "../components/ToDoList";

export default function App() {
  const [tasks, setTasks] = useState([
    "Do laundry",
    "Go to gym",
    "Walk dog"
  ]);

  return (
    <View style={{ padding: 20 }}>
      <Text style={{ fontSize: 24, marginBottom: 10 }}>My To Do List</Text>
      <ToDoList tasks={tasks} />
    </View>
  );
}