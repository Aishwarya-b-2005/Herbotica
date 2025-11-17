
// import { View, StyleSheet } from "react-native";
// import { NavigationContainer } from "@react-navigation/native";
// import { createStackNavigator } from "@react-navigation/stack";
// import HomeScreen from "./src/screen/homepage";
// import CameraScreen from "./src/screen/CameraScreen";
// import MedicinalScreen from "./src/screen/MedicinalScreen";
// import SkincareScreen from "./src/screen/SkincareScreen";
// import PlantDetails from "./src/screen/PlantDetails";
// import AskGeminiScreen from "./src/screen/AskGeminiScreen";

// const Stack = createStackNavigator();

// export default function App() {
//   return (
//     <NavigationContainer>
//       <Stack.Navigator screenOptions={{ headerShown: false }}>
        
//         <Stack.Screen name="Login" component={LoginScreen} />
//         <Stack.Screen name="Signup" component={SignupScreen} />

//         <Stack.Screen name="Home" component={HomeScreen} />
//         <Stack.Screen name="Camera" component={CameraScreen} />
//         <Stack.Screen name="PlantDetails" component={PlantDetails} />
//         <Stack.Screen name="MedicinalScreen" component={MedicinalScreen} />
//         <Stack.Screen name="SkincareScreen" component={SkincareScreen} />
//         <Stack.Screen name="AskGemini" component={AskGeminiScreen} />
//       </Stack.Navigator>
//     </NavigationContainer>
//   );
// }
import { View, StyleSheet } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import HomeScreen from "./src/screen/homepage";
import CameraScreen from "./src/screen/CameraScreen";
import PlantDetails from "./src/screen/PlantDetailScreen";
import AskGeminiScreen from "./src/screen/AskGeminiScreen";
import LoginScreen from "./src/screen/LoginScreen";
import SignupScreen from "./src/screen/SignupScreen";
import ProcedureScreen from "./src/screen/ProcedureScreen";
import PlantDetail from "./src/screen/PlantDetails";
const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login" screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Signup" component={SignupScreen} />
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="Camera" component={CameraScreen} />
        <Stack.Screen name="PlantDetailScreen" component={PlantDetails} />
        <Stack.Screen name="ProcedureScreen" component={ProcedureScreen} />
        <Stack.Screen name="PlantDetails" component={PlantDetail} />
        <Stack.Screen name="AskGemini" component={AskGeminiScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
