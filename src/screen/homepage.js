
import React, { useEffect, useState } from "react";
import { View, Text, TextInput, ScrollView, StyleSheet, Image, TouchableOpacity } from "react-native";
import { getAllPlants } from "../firebaseConfig";
import FloatingGeminiButton from "../components/FloatingGeminiButton";
import TopBar from "../components/TopBar";
export default function PlantListScreen({ navigation }) {
  const [search, setSearch] = useState("");
  const [plants, setPlants] = useState([]);

  useEffect(() => {
    getAllPlants().then(data => setPlants(data));
  }, []);

  const filteredPlants = plants.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <View style={styles.container}>
      {/* Top Bar */}
      {/* <View style={styles.topBar}>
        <Image source={require("../assets/leaf.png")} style={styles.icon} />
        <Text style={styles.title}>HERBOTICA</Text>
        <View style={{ width: 28 }} />
      </View> */}
      <TopBar navigation={navigation} />
      {/* Search */}
      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchInput}
          placeholder="Search for a plant..."
          placeholderTextColor="#aaa"
          value={search}
          onChangeText={setSearch}
        />
      </View>

      {/* Plant List */}
      <ScrollView contentContainerStyle={{ paddingBottom: 140 }}>
        {filteredPlants.map(plant => (
          <TouchableOpacity
            key={plant.id}
            style={styles.card}
            onPress={() => navigation.navigate("PlantDetailScreen", { plantId: plant.id })}
          >
            <Image source={{ uri: plant.imageUrl}} style={styles.image} />
            <Text style={styles.name}>{plant.name}</Text>
            <Text style={styles.desc}>{plant.description}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <FloatingGeminiButton />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0a1a2f", paddingTop: 40 },
  topBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  icon: { width: 28, height: 28, marginRight: 10 },
  title: { flex: 1, fontSize: 24, fontWeight: "bold", color: "#76f812", textAlign: "center" },
  searchContainer: {
    backgroundColor: "#1e3557",
    borderRadius: 10,
    margin: 15,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  searchInput: { color: "white", fontSize: 16 },
  card: {
    backgroundColor: "#1e3557",
    margin: 10,
    borderRadius: 12,
    padding: 15,
    alignItems: "center",
  },
  image: { width: 120, height: 120, resizeMode: "contain", marginBottom: 10 },
  name: { fontSize: 18, fontWeight: "bold", color: "white" },
  desc: { fontSize: 14, color: "#aaa", textAlign: "center", marginTop: 5 },
});
