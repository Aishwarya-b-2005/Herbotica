
import React, { useState } from "react";
import {
  View,
  TextInput,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { GEMINI_API_KEY } from "../../config";

export default function AskGeminiScreen({ navigation }) {
  const [question, setQuestion] = useState("");
  const [response, setResponse] = useState("");
  const [loading, setLoading] = useState(false);

  const handleAsk = async () => {
    if (!question.trim()) {
      alert("Please enter a question!");
      return;
    }

    setLoading(true);
    setResponse("");

    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 30000);

      // Using Gemini 2.5 Flash (fastest and latest)
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${GEMINI_API_KEY}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [
              {
                parts: [
                  {
                    text: question
                  }
                ]
              }
            ]
          }),
          signal: controller.signal,
        }
      );

      clearTimeout(timeoutId);

      const data = await res.json();
      console.log("Response status:", res.status);
      console.log("Raw Gemini response:", data);

      // Check for errors
      if (data.error) {
        setResponse(`⚠️ Error: ${data.error.message}`);
        return;
      }

      // Extract text from response
      const text = data?.candidates?.[0]?.content?.parts?.[0]?.text || "⚠️ No response from Gemini.";
      setResponse(text);

    } catch (err) {
      console.error("Full error:", err);
      if (err.name === 'AbortError') {
        setResponse("⏱️ Request timed out. Please try again.");
      } else {
        setResponse("Error: " + err.message);
      }
    }

    setLoading(false);
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={28} color="#76f812" />
        </TouchableOpacity>
        <Text style={styles.title}>Ask Gemini</Text>
        <View style={{ width: 28 }} />
      </View>

      {/* Question Input */}
      <TextInput
        style={styles.input}
        placeholder="Ask about plants, remedies, or skincare..."
        placeholderTextColor="#999"
        value={question}
        onChangeText={setQuestion}
        multiline
      />

      {/* Ask Button */}
      <TouchableOpacity style={styles.button} onPress={handleAsk}>
        <Ionicons name="sparkles" size={20} color="#0a1a2f" />
        <Text style={styles.buttonText}> Get Answer</Text>
      </TouchableOpacity>

      {/* Response */}
      <View style={styles.responseContainer}>
        <Text style={styles.responseTitle}>Response:</Text>
        {loading ? (
          <ActivityIndicator size="large" color="#76f812" style={{ marginTop: 20 }} />
        ) : (
          <ScrollView style={styles.responseBox}>
            <Text style={styles.responseText}>{response || "🌱 Your answer will appear here..."}</Text>
          </ScrollView>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0a1a2f",
    padding: 20,
    paddingTop: 40,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#76f812",
    textAlign: "center",
  },
  input: {
    backgroundColor: "#1e3557",
    color: "white",
    borderRadius: 10,
    padding: 12,
    marginBottom: 15,
    minHeight: 80,
    textAlignVertical: "top",
  },
  button: {
    backgroundColor: "#76f812",
    padding: 12,
    borderRadius: 8,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  buttonText: {
    color: "#0a1a2f",
    fontWeight: "bold",
    fontSize: 16,
  },
  responseContainer: {
    flex: 1,
    marginTop: 20,
  },
  responseTitle: {
    color: "#76f812",
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
  },
  responseBox: {
    backgroundColor: "#1e3557",
    borderRadius: 10,
    padding: 15,
    flex: 1,
  },
  responseText: {
    color: "#fff",
    fontSize: 16,
    lineHeight: 24,
  },
});