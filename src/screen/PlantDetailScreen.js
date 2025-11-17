import React, { useEffect, useState } from "react";
import { View, Text, ScrollView, Image, TouchableOpacity, StyleSheet } from "react-native";
import { getPlantById } from "../firebaseConfig";
import FloatingGeminiButton from "../components/FloatingGeminiButton";
import TopBar from "../components/TopBar";
import { Ionicons } from "@expo/vector-icons";

export default function PlantDetailScreen({ route, navigation }) {
  const { plantId } = route.params;
  const [plant, setPlant] = useState(null);

  useEffect(() => {
    getPlantById(plantId).then(data => setPlant(data));
  }, []);

  if (!plant) return <Text style={{ color: "#fff", textAlign: "center", marginTop: 50 }}>Loading...</Text>;

  return (
    <View style={styles.container}>
      {/* Scrollable Content */}
      <View style={styles.header}>
              <TouchableOpacity onPress={() => navigation.goBack()}>
                <Ionicons name="arrow-back" size={28} color="#76f812" />
              </TouchableOpacity>
      </View>
       <Text style={styles.title}>HERBOTICA</Text>
      <ScrollView contentContainerStyle={{ paddingBottom: 140 }}>
        <Image source={{ uri: plant.imageUrl }} style={styles.image} />
        <Text style={styles.name}>{plant.name}</Text>
        <Text style={styles.botanical}>{"Botanical name: "+plant.botanicalName}</Text>
        <Text style={styles.desc}>{"Description:  "+plant.description}</Text>

        <Text style={styles.benefitTitle}>Benefits:</Text>
        <Text style={{ color: "#ddd", marginBottom: 10 }}>(Tap on a benefit to know the recipe to prepare it)</Text>
        {plant.benefits.map((b, idx) => (
          <TouchableOpacity
            key={idx}
            style={styles.benefitButton}
            onPress={() => navigation.navigate("ProcedureScreen", { procedureId: b.procedureId })}
          >
            <Text style={styles.benefitText}>{b.title}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <FloatingGeminiButton />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0a1a2f", paddingTop: 40, paddingHorizontal: 15 },
  image: { width: "100%", height: 200, resizeMode: "contain", marginBottom: 15 },
  name: { fontSize: 24, fontWeight: "bold", color: "#76f812", textAlign: "center" },
  botanical: { fontSize: 18, fontStyle: "italic", color: "#aaa", textAlign: "center", marginBottom: 10 },
  desc: { fontSize: 16, color: "#ddd", textAlign: "justify", marginBottom: 20 },
  benefitTitle: { color: "#76f812", fontSize: 20, fontWeight: "bold", marginBottom: 10 },
  benefitButton: { backgroundColor: "#2b6e44", padding: 12, borderRadius: 10, marginVertical: 5 },
  benefitText: { color: "#fff", fontWeight: "bold", fontSize: 16, textAlign: "center" },
});
