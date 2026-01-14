import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View, TextInput } from "react-native";
import { useState } from "react";

export default function App() {
  const [age, setAge] = useState<string>("");

  const parsedAge = Number(age);
  const isValidAge = Number.isFinite(parsedAge) && parsedAge > 0;

  const lower = isValidAge ? (220 - parsedAge) * 0.65 : 0;
  const upper = isValidAge ? (220 - parsedAge) * 0.85 : 0;

  return (
    <View style={styles.container}>
      <View>
        <Text style={{ fontSize: 20, fontWeight: "bold", paddingBottom: 10 }}>
          Heart Rate Limits Calculator
        </Text>
      </View>

      <View>
        <Text>Enter your age:</Text>
        <TextInput
          value={age}
          onChangeText={setAge}
          keyboardType="numeric"
          style={{
            height: 40,
            borderColor: "gray",
            borderWidth: 1,
            width: 95,
            marginVertical: 10,
            paddingHorizontal: 5,
          }}
        />
      </View>

      <View>
        <Text>Lower limit: {lower.toFixed(2)} bpm</Text>
        <Text>Upper limit: {upper.toFixed(2)} bpm</Text>
      </View>

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    paddingTop: 40,
    paddingLeft: 20,
  },
});
