import { collection, doc, setDoc } from "firebase/firestore";
import { db } from "./src/firebaseConfig.js";

const plants = [
  {
    id: "TULSI123456789",
    name: "Tulsi",
    botanicalName: "Ocimum sanctum",
    description: "A small, aromatic, perennial shrub, typically 30–60 cm tall. It has hairy stems, green or purplish leaves (depending on the cultivar), and small purple-pink flowers. It is revered in India for both its medicinal properties and its religious significance.",
    imageUrl: "https://firebasestorage.googleapis.com/v0/b/herboticanew.firebasestorage.app/o/tulsi.jpeg?alt=media&token=6b28a535-3e3b-4b75-9e87-213bb13defae",
    benefits: [
      { title: "Adaptogenic & Stress Relief", procedureId: "PROC_TULSI_01" },
      { title: "Immunity Booster", procedureId: "PROC_TULSI_02" },
      { title: "Respiratory Health", procedureId: "PROC_TULSI_03" },
    ],
  },
  {
    id: "NEEM123456789",
    name: "Neem",
    botanicalName: "Azadirachta indica",
    description: "A fast-growing tree native to India, known for its medicinal and antibacterial properties. Virtually every part of the tree has been used traditionally.",
    imageUrl: "",
    benefits: [
      { "title": "Wound Healing", "procedureId": "PROC_NEEM_01" },
      { "title": "Detoxification", "procedureId": "PROC_NEEM_02" },
      { "title": "Dental Health", "procedureId": "PROC_NEEM_03" }
    ]
  },
  {
    id: "ALOE123456789",
    name: "Aloe Vera",
    botanicalName: "Aloe barbadensis miller",
    description: "A succulent plant species known for its soothing gel used in skincare and digestion remedies.",
    imageUrl: "",
    benefits: [
      { "title": "Digestive Relief", "procedureId": "PROC_ALOE_01" },
      { "title": "Skin Soothing (Burns, Rashes)", "procedureId": "PROC_ALOE_02" },
      { "title": "Moisturizing and Hydrating", "procedureId": "PROC_ALOE_03" }
    ]
  },
  {
    id: "SHAT123456789",
    name: "Shatavari",
    botanicalName: "Asparagus racemosus",
    description: "A well-known adaptogenic herb in Ayurvedic medicine, often referred to as the 'Queen of Herbs' and traditionally used as a reproductive tonic, particularly for females.",
    imageUrl: "",
    benefits: [
      { "title": "Supports Female Reproductive Health", "procedureId": "PROC_SHAT_01" },
      { "title": "Promotes Lactation", "procedureId": "PROC_SHAT_02" },
      { "title": "Adaptogenic and Stress Relief", "procedureId": "PROC_SHAT_03" },
      { "title": "Antioxidant and Anti-inflammatory", "procedureId": "PROC_SHAT_04" }
    ]
  },
  {
    id: "TURM123456789",
    name: "Turmeric",
    botanicalName: "Curcuma longa",
    description: "A common spice known for its active compound curcumin, which provides powerful anti-inflammatory and antioxidant effects.",
    imageUrl: "",
    benefits: [
      { "title": "Anti-inflammatory Support", "procedureId": "PROC_TURM_01" },
      { "title": "Antioxidant Protection", "procedureId": "PROC_TURM_02" },
      { "title": "Aiding Digestion", "procedureId": "PROC_TURM_03" }
    ]
  },
  {
    id: "ASHW123456789",
    name: "Ashwagandha",
    botanicalName: "Withania somnifera",
    description: "Also known as Indian Ginseng, this root is an adaptogenic herb used to help the body manage stress and boost energy.",
    imageUrl: "",
    benefits: [
      { "title": "Reducing Stress and Anxiety", "procedureId": "PROC_ASHW_01" },
      { "title": "Boosting Energy and Stamina", "procedureId": "PROC_ASHW_02" },
      { "title": "Supporting Cognitive Function", "procedureId": "PROC_ASHW_03" }
    ]
  },
  {
    id: "GING123456789",
    name: "Ginger",
    botanicalName: "Zingiber officinale",
    description: "A flowering plant whose rhizome is widely used as a spice and a folk medicine.",
    imageUrl: "",
    benefits: [
      { "title": "Nausea and Motion Sickness Relief", "procedureId": "PROC_GING_01" },
      { "title": "Anti-inflammatory Effects", "procedureId": "PROC_GING_02" },
      { "title": "Aiding Digestion and Bloating", "procedureId": "PROC_GING_03" }
    ]
  },
  {
    id: "BRAH123456789",
    name: "Brahmi (Water Hyssop)",
    botanicalName: "Bacopa monnieri",
    description: "A creeping herb prominent in Ayurvedic medicine, mainly used as a nerve tonic and memory enhancer.",
    imageUrl: "",
    benefits: [
      { "title": "Improving Memory and Concentration", "procedureId": "PROC_BRAH_01" },
      { "title": "Reducing Symptoms of Anxiety", "procedureId": "PROC_BRAH_02" },
      { "title": "Neuroprotective Properties", "procedureId": "PROC_BRAH_03" }
    ]
  },
  {
    id: "AMLA123456789",
    name: "Amla (Indian Gooseberry)",
    botanicalName: "Phyllanthus emblica",
    description: "A fruit-bearing tree native to India, incredibly rich in Vitamin C and antioxidants.",
    imageUrl: "",
    benefits: [
      { "title": "High Vitamin C Source (Immunity)", "procedureId": "PROC_AMLA_01" },
      { "title": "Promoting Hair and Skin Health", "procedureId": "PROC_AMLA_02" },
      { "title": "Aiding in Digestion", "procedureId": "PROC_AMLA_03" }
    ]
  },
  {
    id: "FENU123456789",
    name: "Fenugreek",
    botanicalName: "Trigonella foenum-graecum",
    description: "An annual herb whose seeds are commonly used as a spice and for their purported health benefits.",
    imageUrl: "",
    benefits: [
      { "title": "Aiding Blood Sugar Management", "procedureId": "PROC_FENU_01" },
      { "title": "Improving Digestive Health", "procedureId": "PROC_FENU_02" },
      { "title": "Galactagogue (Promoting Milk Production)", "procedureId": "PROC_FENU_03" }
    ]
  },
  {
    id: "MINT123456789",
    name: "Mint (Peppermint)",
    botanicalName: "Mentha × piperita",
    description: "A popular aromatic herb known for its cooling sensation, often used in culinary and medicinal applications.",
    imageUrl: "",
    benefits: [
      { "title": "Relief from Indigestion and IBS symptoms", "procedureId": "PROC_MINT_01" },
      { "title": "Easing Cold and Nasal Congestion", "procedureId": "PROC_MINT_02" },
      { "title": "Reducing Headaches", "procedureId": "PROC_MINT_03" }
    ]
  }
];

async function populatePlants() {
  for (const plant of plants) {
    await setDoc(doc(collection(db, "plants"), plant.id), plant);
    console.log(`Saved plant: ${plant.name}`);
  }
  console.log("All plants saved successfully!");
}

populatePlants().catch(console.error);
