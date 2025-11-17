
import { initializeApp } from "firebase/app";
import { 
  getFirestore, 
  collection, 
  getDocs, 
  doc, 
  getDoc 
} from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { getStorage } from "firebase/storage";

// ✅ Replace these with your Firebase project config
const firebaseConfig = {
  apiKey: "",
  authDomain: "",
  projectId: "",
  storageBucket: "",
  messagingSenderId: "",
  appId: ""
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

// ✅ Get all plants
export const getAllPlants = async () => {
  const plantsCol = collection(db, "plants");
  const plantsSnapshot = await getDocs(plantsCol);
  const plantsList = plantsSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  console.log("Fetched plants:", plantsList); // 🔍 Debug log
  return plantsList;
};

// ✅ Get plant by ID
export const getPlantById = async (plantId) => {
  const plantDoc = doc(db, "plants", plantId);
  const plantSnap = await getDoc(plantDoc);
  if (plantSnap.exists()) {
    return { id: plantSnap.id, ...plantSnap.data() };
  } else {
    return null;
  }
};


// ✅ Get recipe by ID
export const getRecipeById = async (procedureId) => {
  const recipeDoc = doc(db, "recipes", procedureId); // 🔹 fixed collection name
  const recipeSnap = await getDoc(recipeDoc);

  if (recipeSnap.exists()) {
    return { id: recipeSnap.id, ...recipeSnap.data() };
  } else {
    console.warn("❌ No recipe found for ID:", procedureId);
    return null;
  }
};

