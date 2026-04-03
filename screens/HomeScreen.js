import { FlatList, StyleSheet, View } from "react-native";
import PostCard from "../components/PostCard";
import StoryItem from "../components/StoryItem";
import AddPostScreen from "../screens/AddPostScreen";

const posts = [
  { 
    id: "1", 
    username: "Ry coh Ls", 
    content: "Sometimes, a good life need some bad days too", 
    image: require("../assets/images/2.jpg"),
    comments: [
      { id: "c1", user: "Mah Reh", text: "True, life has ups and downs!" },
      { id: "c2", user: "Kananelo", text: "Very relatable 😄" },
    ],
  },
  { 
    id: "2", 
    username: "Mah Reh Mah Neh", 
    content: "Nahana Morena Molimo ao blessitse ka Bana😊🥰", 
    image: require("../assets/images/Mosotho.jpg"),
    comments: [
      { id: "c1", user: "Ry coh", text: "Blessings always 🙏" },
    ],
  },
  { 
    id: "3", 
    username: "Kananelo Mokete", 
    content: "App tenz please👐💚🙂", 
    image: require("../assets/images/profile.jpg"),
    comments: [],
  },
  { 
    id: "4", 
    username: "Damary Lipholo", 
    content: "🙂", 
    image: require("../assets/images/kan.jpg"),
    comments: [
      { id: "c1", user: "Roxie", text: "😂😂" },
    ],
  },
  { 
    id: "5", 
    username: "Thabelang Tee", 
    content: "No problem that has, no solution", 
    image: require("../assets/images/3.jpg"),
    comments: [],
  },
  { 
    id: "6", 
    username: "Literature", 
    content: "In English we say: I'm done. In poetry we say: ", 
    image: require("../assets/images/pro.jpg"),
    comments: [
      { id: "c1", user: "Thabelang Tee", text: "Nice one!" },
    ],
  },
];

const stories = [
  { id: "1", image: require("../assets/images/2.jpg") },
  { id: "2", username: "Ry coh", image: require("../assets/images/2.jpg") },
  { id: "3", username: "Mah Reh", image: require("../assets/images/3.jpg") },
  { id: "4", username: "Kananelo", image: require("../assets/images/profile.jpg") },
  { id: "5", username: "Thabelang Tee", image: require("../assets/images/kan.jpg") },
  { id: "6", username: "Literature", image: require("../assets/images/pro.jpg") },
];

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <FlatList
        data={posts}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={
          <View>
            <View style={styles.section}>
              <AddPostScreen />
            </View>
            <View style={styles.section}>
              <StoryItem stories={stories} />
            </View>
          </View>
        }
        renderItem={({ item }) => (
          <View style={styles.section}>
            <PostCard post={item} />
          </View>
        )}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#eef1f5",
  },
  section: {
    backgroundColor: "#fff",
    marginBottom: 2,
    paddingVertical: 10,
    borderRadius: 12,
    marginHorizontal: 10,
    elevation: 2,
  },
});