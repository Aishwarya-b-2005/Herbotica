
import React, { useState, useRef, useEffect } from "react";
import { View, TouchableOpacity, Text, StyleSheet, ActivityIndicator, Alert } from "react-native";
import { CameraView, useCameraPermissions } from "expo-camera";

const PLANT_ID_API_KEY = "lmF2qco2tNbMWL7KpO5pEm2KtoeMGxRuFndRYgdG9i98sHpH6W";
// ✅ Correct v3 endpoint
const PLANT_ID_API_URL = "https://api.plant.id/v3/identification";

export default function CameraScreen({ navigation }) {
  const [permission, requestPermission] = useCameraPermissions();
  const cameraRef = useRef(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!permission) requestPermission();
  }, []);

  const takePicture = async () => {
    if (!cameraRef.current) return;
    
    setLoading(true);
    try {
      const photo = await cameraRef.current.takePictureAsync({ 
        base64: true,
        quality: 0.8 // Optimize image size
      });

      console.log("📸 Photo captured, sending to Plant.id API...");

      // ✅ Correct Plant.id API v3 request format
      const response = await fetch(PLANT_ID_API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Api-Key": PLANT_ID_API_KEY,
        },
        body: JSON.stringify({
          images: [`data:image/jpeg;base64,${photo.base64}`],
          similar_images: true,
          // v3 specific parameters
          latitude: null,
          longitude: null,
          health: "all", // Get health assessment too
        }),
      });

      if (!response.ok) {
        const errData = await response.text();
        console.error("❌ API Error:", errData);
        throw new Error(`API error: ${response.status} - ${errData}`);
      }

      const plantData = await response.json();
      console.log("✅ Plant identified:", JSON.stringify(plantData, null, 2));

      // Check if identification was successful
      if (!plantData.result || !plantData.result.classification || 
          !plantData.result.classification.suggestions || 
          plantData.result.classification.suggestions.length === 0) {
        Alert.alert(
          "No Plant Found", 
          "Could not identify any plant in the image. Try taking a clearer photo."
        );
        return;
      }

      navigation.navigate("PlantDetails", { plantData });
    } catch (error) {
      console.error("❌ Plant.id request failed:", error);
      Alert.alert(
        "Error", 
        "Could not identify the plant. Please check your internet connection and try again."
      );
    } finally {
      setLoading(false);
    }
  };

  if (!permission) return <View />;

  if (!permission.granted) {
    return (
      <View style={styles.centered}>
        <Text style={styles.permissionText}>Camera access required</Text>
        <TouchableOpacity style={styles.permissionButton} onPress={requestPermission}>
          <Text style={styles.permissionButtonText}>Grant Permission</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={{ flex: 1 }}>
      <CameraView style={{ flex: 1 }} ref={cameraRef} facing="back" />
      
      {/* Capture Instructions */}
      <View style={styles.instructionBox}>
        <Text style={styles.instructionText}>
          Point camera at a plant leaf or flower
        </Text>
      </View>

      {loading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#00FFAA" />
          <Text style={styles.loadingText}>Identifying plant...</Text>
        </View>
      ) : (
        <TouchableOpacity style={styles.captureButton} onPress={takePicture}>
          <Text style={styles.captureButtonText}>📸 Capture Plant</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  captureButton: {
    position: "absolute",
    bottom: 40,
    alignSelf: "center",
    backgroundColor: "#2d5016",
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 50,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 8,
  },
  captureButtonText: {
    color: "white",
    fontSize: 18,
    fontWeight: "600",
  },
  centered: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fafafa",
    padding: 20,
  },
  permissionText: {
    fontSize: 18,
    color: "#333",
    marginBottom: 20,
    textAlign: "center",
  },
  permissionButton: {
    backgroundColor: "#2d5016",
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
  },
  permissionButtonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
  },
  loadingContainer: {
    position: "absolute",
    bottom: 60,
    alignSelf: "center",
    alignItems: "center",
  },
  loadingText: {
    color: "white",
    fontSize: 14,
    marginTop: 10,
    backgroundColor: "rgba(0,0,0,0.6)",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  instructionBox: {
    position: "absolute",
    top: 60,
    alignSelf: "center",
    backgroundColor: "rgba(0,0,0,0.6)",
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 8,
  },
  instructionText: {
    color: "white",
    fontSize: 14,
    textAlign: "center",
  },
});