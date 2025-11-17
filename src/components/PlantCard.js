import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  Image,
  TouchableOpacity,
  Modal,
  ScrollView,
} from "react-native";

export default function PlantCard({ name, description, image, details, navigation }) {
  const [modalVisible, setModalVisible] = useState(false);

  return (
    <>
      {/* Plant Card (Main List Item) */}
      <TouchableOpacity style={styles.card} onPress={() => setModalVisible(true)}>
        <Image source={image} style={styles.image} />
        <Text style={styles.title}>{name}</Text>
        <Text style={styles.description}>{description}</Text>
      </TouchableOpacity>

      {/* Modal for Details */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <ScrollView contentContainerStyle={styles.scrollArea}>
              <Image source={image} style={styles.modalImage} />
              <Text style={styles.modalTitle}>{name}</Text>
              <Text style={styles.modalText}>{details}</Text>

              {/* --- Navigation Links --- */}
              <TouchableOpacity
                style={styles.linkButton}
                onPress={() => {
                  setModalVisible(false);
                  navigation.navigate("MedicinalScreen", { plant: { name, image } });
                }}
              >
                <Text style={styles.linkText}>🌿 View Medicinal Preparations</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.linkButton, { backgroundColor: "#6c5ce7" }]}
                onPress={() => {
                  setModalVisible(false);
                  navigation.navigate("SkincareScreen", { plant: { name, image } });
                }}
              >
                <Text style={styles.linkText}>💧 View Skincare Tips</Text>
              </TouchableOpacity>

              {/* Close Button */}
              <TouchableOpacity
                style={styles.closeButton}
                onPress={() => setModalVisible(false)}
              >
                <Text style={styles.closeButtonText}>Close</Text>
              </TouchableOpacity>
            </ScrollView>
          </View>
        </View>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#1e3557",
    margin: 10,
    borderRadius: 12,
    padding: 15,
    alignItems: "center",
  },
  image: {
    width: 120,
    height: 120,
    resizeMode: "contain",
    marginBottom: 10,
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    color: "white",
  },
  description: {
    fontSize: 14,
    color: "#aaa",
    textAlign: "center",
    marginTop: 5,
  },
  // Modal Styles
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.6)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalContent: {
    backgroundColor: "#0a1a2f",
    padding: 20,
    borderRadius: 15,
    width: "85%",
    maxHeight: "85%",
  },
  scrollArea: {
    paddingBottom: 40,
  },
  modalImage: {
    width: "100%",
    height: 200,
    resizeMode: "contain",
    marginBottom: 15,
  },
  modalTitle: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#76f812",
    marginBottom: 10,
    textAlign: "center",
  },
  modalText: {
    fontSize: 16,
    color: "#ddd",
    marginBottom: 20,
    textAlign: "justify",
  },
  linkButton: {
    backgroundColor: "#2b6e44",
    padding: 12,
    borderRadius: 10,
    marginVertical: 8,
    alignItems: "center",
  },
  linkText: {
    color: "white",
    fontWeight: "600",
    fontSize: 15,
  },
  closeButton: {
    backgroundColor: "#5b83c0",
    padding: 10,
    borderRadius: 8,
    alignSelf: "center",
    marginTop: 10,
  },
  closeButtonText: {
    color: "white",
    fontWeight: "bold",
  },
});
