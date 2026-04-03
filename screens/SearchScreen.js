import { useState } from "react";
import { FlatList, StyleSheet, Text, TextInput, View } from "react-native";

const users = [
  { id: "1", name: "Thabo Mpesi" },
  { id: "2", name: "Petty Ntjana" },
  { id: "3", name: "Dax" },
  { id: "4", name: "Tjeka-Tjeka" },
  { id: "5", name: "Soccer Bullet" },
];

export default function SearchScreen() {
  const [search, setSearch] = useState("");

  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <View style={styles.container}>
      <TextInput placeholder="Search users..." value={search} onChangeText={setSearch} style={styles.input}/>
      <FlatList data={filteredUsers} keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.name}>{item.name}</Text>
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
  input: {
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 8,
    marginBottom: 10,
  },
  card: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 8,
    marginBottom: 8,
    elevation: 2,
  },
  name: {
    fontSize: 16,
  },
});