import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import { getRecipeById } from "../firebaseConfig";
import FloatingGeminiButton from "../components/FloatingGeminiButton";
import { Ionicons } from "@expo/vector-icons";

export default function ProcedureScreen({ route, navigation }) {
  const { procedureId } = route.params;
  const [recipe, setRecipe] = useState(null);

  useEffect(() => {
    getRecipeById(procedureId).then((data) => setRecipe(data));
  }, []);

  if (!recipe)
    return <Text style={styles.loading}>Loading recipe...</Text>;

  return (
    <View style={{ flex: 1, backgroundColor: "#0a1a2f" }}>
      {/* Header with back button */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={28} color="#76f812" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{recipe.title}</Text>
      </View>

      <ScrollView style={styles.container}>
        {/* Ingredients */}
        <Text style={styles.sectionTitle}>Ingredients</Text>
        {recipe.ingredients?.map((item, index) => (
          <Text key={index} style={styles.listItem}>
            • {item}
          </Text>
        ))}

        {/* Steps */}
        <Text style={styles.sectionTitle}>Steps</Text>
        {recipe.steps?.map((step, index) => (
          <Text key={index} style={styles.listItem}>
            {index + 1}. {step}
          </Text>
        ))}

        {/* Tips */}
        {recipe.tips && (
          <>
            <Text style={styles.sectionTitle}>Tips</Text>
            <Text style={styles.listItem}>{recipe.tips}</Text>
          </>
        )}
      </ScrollView>

      {/* Floating Gemini Button */}
      <FloatingGeminiButton />
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    alignItems: "center",
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: "#1e3557",
  },
  headerTitle: {
    flex: 1,
    fontSize: 22,
    fontWeight: "bold",
    color: "#76f812",
    textAlign: "center",
    marginLeft: 10,
    top:20,
  },
  container: {
    flex: 1,
    padding: 20,
  },
  sectionTitle: {
    fontSize: 18,
    color: "#76f812",
    marginTop: 15,
    marginBottom: 5,
  },
  listItem: {
    color: "#fff",
    fontSize: 16,
    lineHeight: 22,
    marginVertical: 2,
  },
  loading: { color: "#fff", textAlign: "center", marginTop: 50 },
});
