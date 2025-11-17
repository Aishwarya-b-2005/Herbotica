
import React from "react";
import { TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation, useRoute } from "@react-navigation/native";

export default function FloatingGeminiButton() {
  const navigation = useNavigation();
  const route = useRoute();

  // Hide button on AskGemini screen
  if (route?.name === "AskGemini") return null;

  return (
    <TouchableOpacity
      style={styles.fab}
      onPress={() => navigation.navigate("AskGemini")}
    >
      <Ionicons name="sparkles-outline" size={28} color="white" />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  fab: {
    position: "absolute",
    bottom: 25,
    right: 20,
    backgroundColor: "#0fedbdff",
    padding: 15,
    borderRadius: 40,
    elevation: 8,
    shadowColor: "#000",
    shadowOpacity: 0.3,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 5,
  },
});