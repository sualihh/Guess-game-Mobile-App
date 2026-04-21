import { StyleSheet, View} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';



import StartGameScreen from './screens/StartGameScreen';


export default function App() {

   return (  
   <LinearGradient colors={["#4b0082", "#72063c"]} style={styles.rootScreen}>
      <StartGameScreen />
   </LinearGradient>
  );
}

const styles = StyleSheet.create({
   rootScreen: {
       flex: 1,
      backgroundColor: "#ddb52f",
   }

});
