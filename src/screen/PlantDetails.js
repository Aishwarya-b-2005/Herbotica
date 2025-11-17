
import React, { useState, useEffect } from "react";
import { View, Text, Image, ScrollView, StyleSheet, ActivityIndicator, Alert, TouchableOpacity, Linking } from "react-native";
import { GEMINI_API_KEY } from "../../config";

export default function PlantDetails({ route }) {
  const { plantData } = route.params;
  const [extraInfo, setExtraInfo] = useState(null);
  const [loading, setLoading] = useState(false);

  // Debug: Log the entire response to understand structure
  useEffect(() => {
    console.log("🔍 Full Plant Data:", JSON.stringify(plantData, null, 2));
  }, []);

  // ✅ Extract data from Plant.id v3 API response
  // v3 structure: result.classification.suggestions[]
  const classification = plantData?.result?.classification;
  const suggestions = classification?.suggestions || [];
  const topSuggestion = suggestions[0];
  
  // Extract main data
  const plantName = topSuggestion?.name;
  const probability = topSuggestion?.probability || 0;
  const details = topSuggestion?.details;
  
  // Get similar images (v3 returns array)
  const similarImages = topSuggestion?.similar_images || [];
  const primaryImage = similarImages[0]?.url || similarImages[0]?.url_small;
  
  // Get health assessment if available
  const isHealthy = plantData?.result?.is_healthy;
  const healthInfo = plantData?.result?.disease;

  useEffect(() => {
    if (plantName) {
      fetchGeminiInfo(plantName);
    }
  }, [plantName]);

  // 🌿 Fetch detailed medicinal/benefit info from Gemini
  const fetchGeminiInfo = async (name) => {
    setLoading(true);
    try {
      const prompt = `You are a botanical and herbal medicine expert. Provide comprehensive information about "${name}" in this exact format:

🌿 **Common Names & Varieties**
[List common names in different languages/regions]

💊 **Medicinal Properties**
[List traditional and scientifically-backed medicinal uses]

💪 **Health Benefits**
[List specific health benefits with brief explanations]

🧪 **Active Compounds**
[List key chemical compounds if known]

🍵 **How to Use**
[Provide preparation methods: tea, tincture, poultice, etc.]

⚠️ **Safety & Precautions**
[List contraindications, side effects, and warnings]

🌍 **Traditional Uses**
[Describe historical/cultural medicinal uses]

✨ **Interesting Facts**
[Share fascinating botanical or historical information]

Keep each section concise but informative. Use bullet points within sections.`;

      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${GEMINI_API_KEY}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
            generationConfig: {
              temperature: 0.7,
              maxOutputTokens: 3000,
              topP: 0.95,
            },
            safetySettings: [
              { category: "HARM_CATEGORY_HARASSMENT", threshold: "BLOCK_MEDIUM_AND_ABOVE" },
              { category: "HARM_CATEGORY_HATE_SPEECH", threshold: "BLOCK_MEDIUM_AND_ABOVE" },
              { category: "HARM_CATEGORY_SEXUALLY_EXPLICIT", threshold: "BLOCK_MEDIUM_AND_ABOVE" },
              { category: "HARM_CATEGORY_DANGEROUS_CONTENT", threshold: "BLOCK_MEDIUM_AND_ABOVE" }
            ]
          }),
        }
      );

      if (!response.ok) {
        const errorText = await response.text();
        console.error("❌ Gemini API Error:", errorText);
        throw new Error(`API error: ${response.status}`);
      }

      const data = await response.json();

      // ✅ Extract text safely from Gemini response
      let textOutput = "";

      if (data?.candidates?.[0]?.content?.parts?.[0]?.text) {
        textOutput = data.candidates[0].content.parts[0].text;
      } else if (data?.candidates?.[0]?.finishReason === "SAFETY") {
        textOutput = "⚠️ Content was filtered by safety settings. This plant may require careful handling.";
      } else if (data?.promptFeedback?.blockReason) {
        textOutput = `⚠️ Request blocked: ${data.promptFeedback.blockReason}`;
      } else {
        throw new Error("No valid response from Gemini");
      }

      setExtraInfo(textOutput.trim());
    } catch (error) {
      console.error("❌ Gemini error:", error);
      setExtraInfo("❌ Could not fetch medicinal information. Please check your internet connection and API key.");
    } finally {
      setLoading(false);
    }
  };

  const openLink = (url) => {
    Linking.openURL(url).catch(err => 
      Alert.alert("Error", "Could not open link")
    );
  };

  // If no plant identified
  if (!topSuggestion || !plantName) {
    return (
      <View style={styles.centered}>
        <Text style={styles.errorText}>❌ No Plant Identified</Text>
        <Text style={styles.errorSubtext}>
          The image quality may be too low or the plant is not in our database.
        </Text>
        <Text style={styles.errorSubtext}>Please try again with a clearer photo.</Text>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* Header Section */}
      <View style={styles.headerCard}>
        <Text style={styles.title}>{plantName}</Text>
        <View style={styles.confidenceBadge}>
          <Text style={styles.confidenceText}>
            ✓ {(probability * 100).toFixed(1)}% Confidence
          </Text>
        </View>
      </View>

      {/* Main Plant Image */}
      {primaryImage && (
        <Image 
          source={{ uri: primaryImage }} 
          style={styles.mainImage}
          resizeMode="cover"
        />
      )}

      {/* Plant Health Status */}
      {isHealthy !== undefined && (
        <View style={[styles.section, isHealthy ? styles.healthyCard : styles.unhealthyCard]}>
          <Text style={styles.sectionTitle}>
            {isHealthy ? "✅ Plant Appears Healthy" : "⚠️ Health Issue Detected"}
          </Text>
          {!isHealthy && healthInfo && (
            <Text style={styles.text}>
              Possible concern: {healthInfo.name || "Unknown condition"}
              {healthInfo.probability && ` (${(healthInfo.probability * 100).toFixed(1)}% confidence)`}
            </Text>
          )}
        </View>
      )}

      {/* Common Names */}
      {details?.common_names && details.common_names.length > 0 && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>🌸 Common Names</Text>
          <Text style={styles.text}>
            {details.common_names.slice(0, 5).join(" • ")}
          </Text>
        </View>
      )}

      {/* Scientific Classification */}
      {details?.taxonomy && Object.keys(details.taxonomy).length > 0 && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>🔬 Scientific Classification</Text>
          {Object.entries(details.taxonomy).map(([key, value]) => (
            <View key={key} style={styles.taxonomyRow}>
              <Text style={styles.taxonomyLabel}>
                {key.charAt(0).toUpperCase() + key.slice(1)}:
              </Text>
              <Text style={styles.taxonomyValue}>{value}</Text>
            </View>
          ))}
        </View>
      )}

      {/* Plant Description */}
      {details?.description?.value && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>📖 About This Plant</Text>
          <Text style={styles.description}>{details.description.value}</Text>
          {details?.description?.citation && (
            <Text style={styles.citation}>
              Source: {details.description.citation}
            </Text>
          )}
        </View>
      )}

      {/* URL/Wiki Links */}
      {details?.url && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>🔗 External Resources</Text>
          <TouchableOpacity 
            style={styles.linkButton} 
            onPress={() => openLink(details.url)}
          >
            <Text style={styles.linkButtonText}>📚 View Full Plant Profile</Text>
          </TouchableOpacity>
          {details?.wiki_description?.value && (
            <TouchableOpacity 
              style={[styles.linkButton, styles.wikiButton]} 
              onPress={() => openLink(`https://en.wikipedia.org/wiki/${encodeURIComponent(plantName.replace(/ /g, "_"))}`)}
            >
              <Text style={styles.linkButtonText}>🌐 Wikipedia Article</Text>
            </TouchableOpacity>
          )}
        </View>
      )}

      {/* Gemini Medicinal Information */}
      <View style={[styles.section, styles.geminiSection]}>
        <Text style={styles.sectionTitle}>🌿 Medicinal Uses & Traditional Knowledge</Text>
        {loading ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="small" color="#2d5016" />
            <Text style={styles.loadingText}>
              Gathering medicinal information from herbal databases...
            </Text>
          </View>
        ) : extraInfo ? (
          <Text style={styles.geminiContent}>{extraInfo}</Text>
        ) : (
          <Text style={styles.errorText}>Unable to load medicinal information.</Text>
        )}
      </View>

      {/* Alternative Suggestions */}
      {suggestions.length > 1 && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>🔄 Other Possible Matches</Text>
          {suggestions.slice(1, 4).map((alt, idx) => (
            <View key={idx} style={styles.altMatch}>
              <Text style={styles.altName}>{alt.name}</Text>
              <Text style={styles.altProb}>
                {(alt.probability * 100).toFixed(1)}%
              </Text>
            </View>
          ))}
        </View>
      )}

      {/* Critical Disclaimer */}
      <View style={styles.disclaimerCard}>
        <Text style={styles.disclaimerTitle}>⚠️ IMPORTANT DISCLAIMER</Text>
        <Text style={styles.disclaimerText}>
          • This app is for EDUCATIONAL purposes only{"\n"}
          • NEVER consume any plant without expert verification{"\n"}
          • Plant misidentification can be dangerous or fatal{"\n"}
          • ALWAYS consult qualified professionals before medicinal use{"\n"}
          • Some plants are protected species - check local laws{"\n"}
          • Accuracy varies by image quality and plant condition
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 40,
    backgroundColor: "#f5f5f5",
  },
  centered: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 30,
    backgroundColor: "#f5f5f5",
  },
  errorText: {
    fontSize: 18,
    fontWeight: "700",
    color: "#d32f2f",
    textAlign: "center",
    marginBottom: 12,
  },
  errorSubtext: {
    fontSize: 14,
    color: "#666",
    textAlign: "center",
    marginTop: 4,
  },
  headerCard: {
    backgroundColor: "#ffffff",
    padding: 20,
    borderRadius: 12,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#2d5016",
    marginBottom: 10,
    fontStyle: "italic",
  },
  confidenceBadge: {
    backgroundColor: "#e8f5e9",
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 20,
    alignSelf: "flex-start",
    borderWidth: 1,
    borderColor: "#4caf50",
  },
  confidenceText: {
    color: "#2d5016",
    fontSize: 14,
    fontWeight: "700",
  },
  mainImage: {
    width: "100%",
    height: 280,
    borderRadius: 12,
    marginBottom: 16,
    backgroundColor: "#e0e0e0",
  },
  section: {
    backgroundColor: "#ffffff",
    padding: 18,
    borderRadius: 12,
    marginBottom: 14,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 3,
    elevation: 2,
  },
  healthyCard: {
    backgroundColor: "#e8f5e9",
    borderLeftWidth: 5,
    borderLeftColor: "#4caf50",
  },
  unhealthyCard: {
    backgroundColor: "#fff3e0",
    borderLeftWidth: 5,
    borderLeftColor: "#ff9800",
  },
  geminiSection: {
    backgroundColor: "#f1f8e9",
    borderLeftWidth: 5,
    borderLeftColor: "#7cb342",
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: "700",
    color: "#2d5016",
    marginBottom: 12,
  },
  text: {
    fontSize: 15,
    lineHeight: 23,
    color: "#424242",
  },
  description: {
    fontSize: 15,
    lineHeight: 24,
    color: "#333",
  },
  citation: {
    fontSize: 12,
    color: "#757575",
    marginTop: 8,
    fontStyle: "italic",
  },
  taxonomyRow: {
    flexDirection: "row",
    marginBottom: 6,
    paddingVertical: 2,
  },
  taxonomyLabel: {
    fontSize: 14,
    fontWeight: "600",
    color: "#616161",
    width: 100,
  },
  taxonomyValue: {
    fontSize: 14,
    color: "#333",
    flex: 1,
    fontStyle: "italic",
  },
  loadingContainer: {
    alignItems: "center",
    paddingVertical: 16,
  },
  loadingText: {
    fontSize: 13,
    color: "#666",
    marginTop: 10,
    textAlign: "center",
  },
  geminiContent: {
    fontSize: 14,
    lineHeight: 22,
    color: "#1a1a1a",
  },
  linkButton: {
    backgroundColor: "#2196f3",
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 8,
  },
  wikiButton: {
    backgroundColor: "#607d8b",
  },
  linkButtonText: {
    color: "#ffffff",
    fontSize: 15,
    fontWeight: "600",
  },
  altMatch: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 8,
    paddingHorizontal: 12,
    backgroundColor: "#f5f5f5",
    borderRadius: 6,
    marginBottom: 6,
  },
  altName: {
    fontSize: 14,
    color: "#333",
    flex: 1,
    fontStyle: "italic",
  },
  altProb: {
    fontSize: 13,
    fontWeight: "600",
    color: "#666",
  },
  disclaimerCard: {
    backgroundColor: "#ffebee",
    padding: 18,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: "#ef5350",
    marginTop: 8,
  },
  disclaimerTitle: {
    fontSize: 16,
    fontWeight: "800",
    color: "#c62828",
    marginBottom: 10,
    textAlign: "center",
  },
  disclaimerText: {
    fontSize: 13,
    lineHeight: 22,
    color: "#d32f2f",
    fontWeight: "500",
  },
});