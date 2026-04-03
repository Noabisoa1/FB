import { Ionicons } from "@expo/vector-icons";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { StyleSheet } from "react-native";
import HomeScreen from "../screens/HomeScreen";
import NotificationScreen from "../screens/NotificationScreen";
import ProfileScreen from "../screens/ProfileScreen";
import SearchScreen from "../screens/SearchScreen";

const Tab = createBottomTabNavigator();

export default function BottomTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarShowLabel: false, 
        tabBarIcon: ({ focused }) => {
          const iconName = getIcon(route.name);
          const color = focused ? styles.icon.colorActive : styles.icon.colorInactive;
          return <Ionicons name={iconName} size={styles.icon.size} color={color} />;
        },
        tabBarStyle: styles.tabBar,
      })}>
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Search" component={SearchScreen} />
      <Tab.Screen name="Notifications" component={NotificationScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}

function getIcon(name) {
  switch (name) {
    case "Home":
      return "home";
    case "Search":
      return "search";
    case "Notifications":
      return "notifications";
    case "Profile":
      return "person";
    default:
      return "ellipse";
  }
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: "#fff",
    height: 60,
    borderTopWidth: 0,
    elevation: 5,
  },
  icon: {
    colorActive: "#1877f2",
    colorInactive: "gray",  
    size: 28,               
  },
});