// app/index.tsx

import axios from "axios";
import { useEffect, useState } from "react";
import { View, Text, FlatList, StyleSheet } from "react-native";

type NameItem = {
  id: number;
  name: string;
};

export default function HomeScreen() {
  const [names, setNames] = useState<NameItem[]>([]);

  useEffect(() => {
    async function loadNames() {
      try {
        const response = await axios.get<NameItem[]>(
          "http://localhost:8080/names"
        );

        setNames(response.data);
      } catch (error) {
        console.log("Ошибка загрузки:", error);
      }
    }

    loadNames();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Names из PostgreSQL</Text>
      <FlatList
        data={names}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.name}>{item.name}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0f172a",
    padding: 20,
    paddingTop: 60,
  },
  title: {
    color: "white",
    fontSize: 24,
    fontWeight: "800",
    marginBottom: 20,
  },
  card: {
    backgroundColor: "#1e293b",
    padding: 16,
    borderRadius: 16,
    marginBottom: 10,
  },
  name: {
    color: "white",
    fontSize: 18,
  },
});