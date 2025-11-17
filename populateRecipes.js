import { collection, doc, setDoc } from "firebase/firestore";
import { db } from "./src/firebaseConfig.js";

// 🌿 Recipes for each procedureId
const recipes = [
  {
    id: "PROC_TULSI_01", // must match plant's benefit.procedureId
    title: "Adaptogenic & Stress Relief - Tulsi Tea",
    ingredients: [
      "5–6 Tulsi leaves",
      "1 cup water",
      "1 tsp honey (optional)",
      "A pinch of black pepper"
    ],
    steps: [
      "Boil 1 cup of water in a pan.",
      "Add Tulsi leaves and simmer for 5 minutes.",
      "Strain the tea into a cup.",
      "Add honey and black pepper before drinking."
    ],
    tips: "Drink twice daily to reduce stress and improve mental clarity.",
  },
  {
    id: "PROC_TULSI_02",
    title: "Immunity Booster - Tulsi Ginger Decoction",
    ingredients: [
      "1 inch ginger (crushed)",
      "6 Tulsi leaves",
      "2 cups water",
      "1 tsp jaggery or honey"
    ],
    steps: [
      "Boil water with ginger and Tulsi leaves for 10 minutes.",
      "Strain and add jaggery or honey.",
      "Drink warm."
    ],
    tips: "Best consumed during seasonal changes to boost immunity.",
  },
  {
    id: "PROC_TULSI_03",
    title: "Respiratory Health - Tulsi Steam Inhalation",
    ingredients: [
      "A handful of Tulsi leaves",
      "Hot water in a large bowl",
      "Towel to cover head"
    ],
    steps: [
      "Add Tulsi leaves to hot water.",
      "Cover your head with a towel and inhale the steam for 5–7 minutes.",
      "Repeat once daily for relief from congestion or cold."
    ],
    tips: "Great for sinus and respiratory wellness during winters.",
  },
  {
    id: "PROC_NEEM_01",
    title: "Wound Healing - Neem Paste",
    ingredients: [
      "Fresh Neem leaves (10-12)",
      "1 tsp turmeric powder",
      "A few drops of water"
    ],
    steps: [
      "Grind neem leaves into a fine paste using a little water.",
      "Mix turmeric powder into the paste.",
      "Apply directly to the wound or affected area.",
      "Leave for 20-30 minutes, then rinse with clean water."
    ],
    tips: "Use daily until the wound heals."
  },
  {
    id: "PROC_NEEM_02",
    title: "Detoxification - Neem Tea",
    ingredients: [
      "10 neem leaves",
      "1 cup boiling water",
      "1 tsp honey (optional)"
    ],
    steps: [
      "Add neem leaves to boiling water.",
      "Simmer for 5 minutes and strain.",
      "Add honey if desired before drinking."
    ],
    tips: "Drink once daily in the morning on an empty stomach."
  },
  {
    id: "PROC_NEEM_03",
    title: "Dental Health - Neem Chewing Stick",
    ingredients: [
      "Fresh neem twig or stick"
    ],
    steps: [
      "Chew the neem twig gently to clean teeth.",
      "Use the fibrous end to brush teeth naturally.",
      "Rinse mouth with water afterward."
    ],
    tips: "Use daily for healthy gums and teeth."
  },
  {
    id: "PROC_ALOE_01",
    title: "Digestive Relief - Aloe Vera Juice",
    ingredients: [
      "1 tbsp fresh aloe vera gel",
      "1 cup water",
      "1 tsp honey (optional)"
    ],
    steps: [
      "Blend aloe vera gel with water until smooth.",
      "Add honey if desired.",
      "Drink on an empty stomach."
    ],
    tips: "Consume daily to improve digestion."
  },
  {
    id: "PROC_ALOE_02",
    title: "Skin Soothing - Aloe Vera Gel",
    ingredients: [
      "Fresh aloe vera leaf"
    ],
    steps: [
      "Cut leaf and extract gel.",
      "Apply gel directly to burns, rashes, or irritated skin.",
      "Leave for 20-30 minutes and rinse if needed."
    ],
    tips: "Apply 1-2 times daily for relief."
  },
  {
    id: "PROC_ALOE_03",
    title: "Moisturizing and Hydrating - Aloe Face Mask",
    ingredients: [
      "2 tbsp aloe vera gel",
      "1 tsp honey",
      "1 tsp yogurt (optional)"
    ],
    steps: [
      "Mix aloe gel, honey, and yogurt into a smooth paste.",
      "Apply to face and neck.",
      "Leave for 15-20 minutes and rinse with lukewarm water."
    ],
    tips: "Use 2-3 times a week for hydrated skin."
  },
  {
    id: "PROC_SHAT_01",
    title: "Supports Female Reproductive Health - Shatavari Tea",
    ingredients: [
      "1 tsp Shatavari powder",
      "1 cup milk or water",
      "Honey (optional)"
    ],
    steps: [
      "Boil milk or water and add Shatavari powder.",
      "Simmer for 5 minutes and strain.",
      "Add honey if desired."
    ],
    tips: "Drink once daily to support reproductive health."
  },
  {
    id: "PROC_SHAT_02",
    title: "Promotes Lactation - Shatavari Milk",
    ingredients: [
      "1 tsp Shatavari powder",
      "1 cup milk",
      "A pinch of cardamom"
    ],
    steps: [
      "Boil milk and add Shatavari powder.",
      "Simmer for 5 minutes and strain.",
      "Add cardamom before drinking."
    ],
    tips: "Consume after meals to enhance milk production."
  },
  {
    id: "PROC_SHAT_03",
    title: "Adaptogenic and Stress Relief - Shatavari Tea",
    ingredients: [
      "1 tsp Shatavari powder",
      "1 cup water",
      "1 tsp honey (optional)"
    ],
    steps: [
      "Boil water and add Shatavari powder.",
      "Simmer for 5 minutes and strain.",
      "Add honey if desired."
    ],
    tips: "Drink twice daily to reduce stress."
  },
  {
    id: "PROC_SHAT_04",
    title: "Antioxidant and Anti-inflammatory - Shatavari Decoction",
    ingredients: [
      "1 tsp Shatavari powder",
      "1 cup water",
      "A pinch of black pepper"
    ],
    steps: [
      "Boil water and add Shatavari powder and black pepper.",
      "Simmer for 5-7 minutes and strain.",
      "Drink warm."
    ],
    tips: "Consume daily for antioxidant benefits."
  },
  {
    id: "PROC_TURM_01",
    title: "Anti-inflammatory Support - Turmeric Milk",
    ingredients: [
      "1 tsp turmeric powder",
      "1 cup milk",
      "A pinch of black pepper",
      "Honey (optional)"
    ],
    steps: [
      "Boil milk and add turmeric and black pepper.",
      "Simmer for 5 minutes.",
      "Add honey and drink warm."
    ],
    tips: "Drink daily to reduce inflammation."
  },
  {
    id: "PROC_TURM_02",
    title: "Antioxidant Protection - Turmeric Tea",
    ingredients: [
      "1 tsp turmeric powder",
      "1 cup water",
      "A pinch of cinnamon",
      "Honey (optional)"
    ],
    steps: [
      "Boil water and add turmeric and cinnamon.",
      "Simmer for 5 minutes and strain.",
      "Add honey before drinking."
    ],
    tips: "Drink once daily for antioxidant support."
  },
  {
    id: "PROC_TURM_03",
    title: "Aiding Digestion - Turmeric Digestive Drink",
    ingredients: [
      "1 tsp turmeric powder",
      "1 cup warm water",
      "A pinch of black pepper"
    ],
    steps: [
      "Mix turmeric and black pepper in warm water.",
      "Stir well and drink slowly before meals."
    ],
    tips: "Use daily to improve digestion."
  },
  {
    id: "PROC_ASHW_01",
    title: "Reducing Stress and Anxiety - Ashwagandha Tea",
    ingredients: [
      "1 tsp Ashwagandha powder",
      "1 cup water",
      "Honey (optional)"
    ],
    steps: [
      "Boil water and add Ashwagandha powder.",
      "Simmer for 5 minutes and strain.",
      "Add honey before drinking."
    ],
    tips: "Drink once daily to calm the mind."
  },
  {
    id: "PROC_ASHW_02",
    title: "Boosting Energy and Stamina - Ashwagandha Milk",
    ingredients: [
      "1 tsp Ashwagandha powder",
      "1 cup milk",
      "A pinch of nutmeg",
      "Honey (optional)"
    ],
    steps: [
      "Boil milk and add Ashwagandha powder.",
      "Simmer for 5 minutes and strain.",
      "Add nutmeg and honey before drinking."
    ],
    tips: "Consume in the morning for energy."
  },
  {
    id: "PROC_ASHW_03",
    title: "Supporting Cognitive Function - Ashwagandha Brain Tonic",
    ingredients: [
      "1 tsp Ashwagandha powder",
      "1 cup water",
      "1 tsp ghee (optional)"
    ],
    steps: [
      "Boil water and add Ashwagandha powder.",
      "Simmer for 5 minutes and strain.",
      "Add ghee if desired."
    ],
    tips: "Drink once daily to support focus and memory."
  },
  {
    id: "PROC_GING_01",
    title: "Nausea and Motion Sickness Relief - Ginger Tea",
    ingredients: [
      "1 inch fresh ginger",
      "1 cup water",
      "Honey or lemon (optional)"
    ],
    steps: [
      "Slice ginger and boil in water for 5-7 minutes.",
      "Strain into a cup.",
      "Add honey or lemon before drinking."
    ],
    tips: "Drink before travel to prevent nausea."
  },
  {
    id: "PROC_GING_02",
    title: "Anti-inflammatory Effects - Ginger Decoction",
    ingredients: [
      "1 inch fresh ginger",
      "1 cup water",
      "A pinch of black pepper"
    ],
    steps: [
      "Boil ginger and black pepper in water for 5 minutes.",
      "Strain and drink warm."
    ],
    tips: "Consume daily to reduce inflammation."
  },
  {
    id: "PROC_GING_03",
    title: "Aiding Digestion and Bloating - Ginger Lemon Water",
    ingredients: [
      "1 inch fresh ginger",
      "1 cup warm water",
      "1 tsp lemon juice"
    ],
    steps: [
      "Boil ginger in water for 5 minutes and strain.",
      "Add lemon juice and drink before meals."
    ],
    tips: "Use daily to improve digestion."
  },
  {
    id: "PROC_BRAH_01",
    title: "Improving Memory and Concentration - Brahmi Tea",
    ingredients: [
      "1 tsp dried Brahmi leaves or powder",
      "1 cup water",
      "1 tsp honey (optional)"
    ],
    steps: [
      "Boil water and add Brahmi leaves or powder.",
      "Simmer for 5 minutes and strain.",
      "Add honey if desired before drinking."
    ],
    tips: "Drink once daily in the morning to improve memory and focus."
  },
  {
    id: "PROC_BRAH_02",
    title: "Reducing Symptoms of Anxiety - Brahmi Infusion",
    ingredients: [
      "1 tsp Brahmi powder",
      "1 cup warm water",
      "A few Tulsi leaves (optional)"
    ],
    steps: [
      "Mix Brahmi powder in warm water.",
      "Add Tulsi leaves for additional calming effects.",
      "Let steep for 5 minutes before drinking."
    ],
    tips: "Consume daily in the evening to relax and ease anxiety."
  },
  {
    id: "PROC_BRAH_03",
    title: "Neuroprotective Properties - Brahmi Ghee Tonic",
    ingredients: [
      "1 tsp Brahmi powder",
      "1 tsp ghee",
      "1/2 cup warm milk"
    ],
    steps: [
      "Mix Brahmi powder with ghee and warm milk.",
      "Stir until fully combined.",
      "Drink slowly before bedtime."
    ],
    tips: "Use regularly to support brain and nerve health."
  },
  {
    id: "PROC_AMLA_01",
    title: "High Vitamin C Source (Immunity) - Amla Juice",
    ingredients: [
      "2 fresh Amla fruits (or 2 tbsp Amla powder)",
      "1 cup water",
      "1 tsp honey (optional)"
    ],
    steps: [
      "Blend Amla fruits with water and strain the juice.",
      "Add honey if desired.",
      "Drink immediately for best results."
    ],
    tips: "Consume daily in the morning to boost immunity."
  },
  {
    id: "PROC_AMLA_02",
    title: "Promoting Hair and Skin Health - Amla Hair Mask",
    ingredients: [
      "2 tbsp Amla powder",
      "2 tbsp yogurt",
      "1 tbsp coconut oil"
    ],
    steps: [
      "Mix all ingredients to form a paste.",
      "Apply evenly to scalp and hair.",
      "Leave for 30 minutes and rinse with mild shampoo."
    ],
    tips: "Use twice weekly for healthy hair and glowing skin."
  },
  {
    id: "PROC_AMLA_03",
    title: "Aiding in Digestion - Amla Water",
    ingredients: [
      "1 tsp Amla powder",
      "1 cup warm water",
      "A pinch of rock salt"
    ],
    steps: [
      "Stir Amla powder and rock salt into warm water.",
      "Mix well until fully dissolved.",
      "Drink before meals."
    ],
    tips: "Use daily to enhance digestive function."
  },
  {
    id: "PROC_FENU_01",
    title: "Aiding Blood Sugar Management - Fenugreek Water",
    ingredients: [
      "1 tsp Fenugreek seeds",
      "1 cup water"
    ],
    steps: [
      "Soak Fenugreek seeds in water overnight.",
      "Strain and drink the water on an empty stomach."
    ],
    tips: "Consume daily in the morning for better blood sugar control."
  },
  {
    id: "PROC_FENU_02",
    title: "Improving Digestive Health - Fenugreek Tea",
    ingredients: [
      "1 tsp Fenugreek seeds",
      "1 cup water",
      "A few mint leaves (optional)"
    ],
    steps: [
      "Boil water and add Fenugreek seeds.",
      "Simmer for 5 minutes and strain.",
      "Add mint leaves for flavor and drink warm."
    ],
    tips: "Drink after meals to promote digestion."
  },
  {
    id: "PROC_FENU_03",
    title: "Galactagogue (Promoting Milk Production) - Fenugreek Milk",
    ingredients: [
      "1 tsp Fenugreek seeds",
      "1 cup milk",
      "1 tsp jaggery or honey"
    ],
    steps: [
      "Boil milk with Fenugreek seeds for 5-7 minutes.",
      "Strain and sweeten with jaggery or honey.",
      "Drink warm."
    ],
    tips: "Consume daily to support lactation in nursing mothers."
  },
  {
    id: "PROC_MINT_01",
    title: "Relief from Indigestion and IBS Symptoms - Mint Tea",
    ingredients: [
      "10-12 fresh Mint leaves",
      "1 cup water",
      "1 tsp honey (optional)"
    ],
    steps: [
      "Boil water and add Mint leaves.",
      "Simmer for 5 minutes and strain.",
      "Add honey if desired."
    ],
    tips: "Drink after meals to relieve indigestion and bloating."
  },
  {
    id: "PROC_MINT_02",
    title: "Easing Cold and Nasal Congestion - Mint Steam Inhalation",
    ingredients: [
      "A handful of Mint leaves",
      "2 cups hot water"
    ],
    steps: [
      "Add Mint leaves to a bowl of hot water.",
      "Cover your head with a towel and inhale the steam for 5–10 minutes."
    ],
    tips: "Do once or twice daily to relieve nasal congestion."
  },
  {
    id: "PROC_MINT_03",
    title: "Reducing Headaches - Mint Balm",
    ingredients: [
      "2 tbsp Mint leaves paste",
      "1 tsp coconut oil"
    ],
    steps: [
      "Mix Mint paste with coconut oil.",
      "Apply gently on forehead and temples.",
      "Leave for 15–20 minutes."
    ],
    tips: "Use when headache starts for quick relief."
  }

];

// 🪴 Function to populate recipes
async function populateRecipes() {
  for (const recipe of recipes) {
    await setDoc(doc(collection(db, "recipes"), recipe.id), recipe);
    console.log(`✅ Saved recipe: ${recipe.title}`);
  }
  console.log("🎉 All recipes saved successfully!");
}

// Run the script
populateRecipes().catch(console.error);
