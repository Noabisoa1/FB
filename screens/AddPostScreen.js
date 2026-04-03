import { Ionicons } from "@expo/vector-icons";
import { Image, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

export default function AddPostScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.postBox}>
        <Image source={{ uri: "https://via.placeholder.com/50" }} style={styles.avatar} />
        <TextInput placeholder="What's on your mind?" style={styles.input} multiline />
        <TouchableOpacity style={styles.iconContainer}>
          <Ionicons name="image-outline" style={styles.icon} />
          <Text style={styles.iconLabel}>Photo</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.postButton}>
          <Text style={styles.postButtonText}>Post</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 15,
    backgroundColor: "#fff",
  },
  postBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f2f2f2",
    padding: 10,
    borderRadius: 20,
    elevation: 3,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 10,
  },
  input: {
    flex: 1,
    paddingVertical: 8,
  },
  iconContainer: {
    alignItems: "center",
    marginLeft: 10,
  },
  icon: {
    fontSize: 26,
    color: "#4CAF50",
  },
  iconLabel: {
    fontSize: 12,
    marginTop: 2,
    color: "#555",
  },
  postButton: {
    backgroundColor: "#1877f2",
    paddingVertical: 8,
    paddingHorizontal: 15,
    borderRadius: 20,
    marginLeft: 10,
    elevation: 2,
  },
  postButtonText: {
    color: "#fff",
    fontWeight: "bold",
  },
});