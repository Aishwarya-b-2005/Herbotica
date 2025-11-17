// import React from "react";
// import { View, Text, StyleSheet, Platform, StatusBar } from "react-native";
// import { Ionicons } from "@expo/vector-icons";

// export default function TopBar() {
//   return (
//     <View style={styles.topBar}>
//       <Ionicons name="leaf" size={32} color="#a0f10b" style={styles.icon} />
//       <Text style={styles.title}>HERBOTICA</Text>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   topBar: {
//     position: "absolute",
//     top: 0,
//     left: 0,
//     right: 0,
//     paddingBottom: 15,
//     flexDirection: "row",
//     alignItems: "center",
//     justifyContent: "center",
//     backgroundColor: "#0f1c33",
//     borderBottomWidth: 1,
//     borderBottomColor: "#223d6b",
//     zIndex: 1000,
//   },
//   icon: { marginRight: 10 },
//   title: { fontSize: 24, color: "#a0f10b", fontWeight: "bold" },
// });
// src/components/TopBar.js
import React, { useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet, Modal } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { auth } from "../firebaseConfig";
import { signOut } from "firebase/auth";

export default function TopBar({ navigation }) {
  const [modalVisible, setModalVisible] = useState(false);
  const user = auth.currentUser;

  const handleLogout = async () => {
    try {
      await signOut(auth);
      setModalVisible(false);
      navigation.replace("Login");
    } catch (err) {
      console.log("Logout error:", err);
    }
  };

  return (
    <View style={styles.topBar}>
      {/* Leaf icon → user profile modal */}
      <TouchableOpacity onPress={() => setModalVisible(true)}>
        <Ionicons name="leaf" size={32} color="#76f812" />
      </TouchableOpacity>

      <Text style={styles.title}>HERBOTICA</Text>

      {/* Camera icon → navigate to Camera screen */}
      <TouchableOpacity onPress={() => navigation.navigate("Camera")}>
        <Ionicons name="camera-outline" size={28} color="#76f812" />
      </TouchableOpacity>

      {/* User Info Modal */}
      <Modal
        transparent
        visible={modalVisible}
        animationType="fade"
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>👤 Logged in as:</Text>
            <Text style={styles.modalEmail}>
              {user?.email || "Guest User"}
            </Text>

            <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
              <Text style={styles.logoutText}>Logout</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => setModalVisible(false)}>
              <Text style={styles.closeText}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  topBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#102542",
    paddingVertical: 12,
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 24,
    color: "#76f812",
    fontWeight: "bold",
    textAlign: "center",
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalContent: {
    backgroundColor: "#1e3557",
    padding: 20,
    borderRadius: 12,
    width: "80%",
    alignItems: "center",
  },
  modalTitle: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
  },
  modalEmail: {
    color: "#76f812",
    fontSize: 16,
    marginBottom: 20,
  },
  logoutButton: {
    backgroundColor: "#76f812",
    borderRadius: 8,
    paddingVertical: 10,
    paddingHorizontal: 20,
    marginBottom: 10,
  },
  logoutText: {
    color: "#0a1a2f",
    fontWeight: "bold",
  },
  closeText: {
    color: "#ddd",
    fontSize: 14,
  },
});
