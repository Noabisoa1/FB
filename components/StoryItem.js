import { Ionicons } from "@expo/vector-icons";
import { Image, ScrollView, StyleSheet, Text, View } from "react-native";

export default function StoryItem({ stories }) {
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false}>
      {stories.map((story, index) => (
        <View key={story.id} style={styles.story}>
          <View style={styles.imageWrapper}>
            <Image source={story.image} style={styles.image} />
            {index === 0 && (
              <View style={styles.addIcon}>
                <Ionicons name="add" size={14} color="#fff" />
              </View>
            )}
          </View>
          <Text style={styles.username}>
            {index === 0 ? "Add Story" : story.username}
          </Text>

        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  story: {
    alignItems: "center",
    marginHorizontal: 8,
    marginTop: 10,
  },

  imageWrapper: {
    position: "relative",
  },

  image: {
    width: 60,
    height: 60,
    borderRadius: 30,
    marginBottom: 5,
    borderWidth: 2,
    borderColor: "#0004ff",
  },
  addIcon: {
    position: "absolute",
    bottom: 0,
    right: 0,
    backgroundColor: "blue",
    width: 18,
    height: 18,
    borderRadius: 9,
    justifyContent: "center",
    alignItems: "center",

    borderWidth: 2,
    borderColor: "#fff",
  },

  username: {
    fontSize: 12,
  },
});