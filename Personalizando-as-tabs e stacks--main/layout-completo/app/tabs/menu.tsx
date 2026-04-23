import { View, Text, Image, ScrollView } from "react-native";
import styles from "../css/homeStyle";

export default function Home() {
  return (
    <ScrollView>
      <Text style={styles.titulo}>Tela Inicial</Text>
      <View style={styles.contCard}>
        <View style={styles.card}>

        </View>
        <View style={styles.card}>

        </View>
      </View>
    </ScrollView>
  );
}
