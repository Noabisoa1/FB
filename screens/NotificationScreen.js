import { FlatList, StyleSheet, Text, View } from "react-native";

const notifications = [
  { id: "1", message: "Reah liked your post." },
  { id: "2", message: "Nthati commented on your photo." },
  { id: "3", message: "Moeketsi started following you." },
  { id: "4", message: "Semthembele shared your post." },
];

export default function NotificationsScreen() {
  return (
    <View style={styles.container}>
      <FlatList
        data={notifications}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.text}>{item.message}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f2f2f2",
    padding: 10,
  },
  card: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    elevation: 2,
  },
  text: {
    fontSize: 14,
  },
});