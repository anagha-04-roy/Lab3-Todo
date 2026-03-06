import { View, Text } from "react-native";

export default function ToDoList({ tasks }: { tasks: string[] }) {
  return (
    <View style={{ marginTop: 10 }}>
      {tasks.map((task, index) => (
        <Text key={index} style={{ fontSize: 18, color: "gray", marginVertical: 4 }}>
          • {task}
        </Text>
      ))}
    </View>
  );
}