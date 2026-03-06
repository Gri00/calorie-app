import { FOOD_DATABASE } from "@/constants/foods";
import { Colors } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";
import { MaterialIcons } from "@expo/vector-icons";
import { useMemo, useState } from "react";
import {
  FlatList,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function SearchScreen() {
  const [query, setQuery] = useState("");

  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme ?? "light"];

  const filteredFoods = useMemo(() => {
    if (!query) return [];

    return FOOD_DATABASE.filter((food) => {
      return (
        food.nameEn.toLowerCase().includes(query.toLowerCase()) ||
        food.nameSr.toLowerCase().includes(query.toLowerCase())
      );
    });
  }, [query]);

  return (
    <SafeAreaView
      edges={["top", "left", "right"]}
      style={{
        flex: 1,
        backgroundColor: theme.background,
        paddingHorizontal: 20,
      }}
    >
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          marginBottom: 20,
          gap: 10,
        }}
      >
        <MaterialIcons name="search" size={28} color={theme.tint} />

        <Text
          style={{
            fontSize: 28,
            fontWeight: "bold",
            color: theme.tint,
          }}
        >
          Kol`ko kalorija ?
        </Text>
      </View>

      {/* SEARCH */}
      <TextInput
        placeholder="Pretraži hranu..."
        placeholderTextColor={theme.icon}
        value={query}
        onChangeText={setQuery}
        style={{
          backgroundColor: theme.surface,
          padding: 14,
          borderRadius: 16,
          fontSize: 16,
          color: theme.text,
          marginBottom: 15,
        }}
      />

      {/* RESULTS */}
      <FlatList
        data={filteredFoods}
        keyExtractor={(item) => item.id}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{ paddingBottom: 120 }}
        renderItem={({ item }) => {
          return (
            <TouchableOpacity
              style={{
                backgroundColor: theme.glass,
                padding: 18,
                borderRadius: 20,
                marginBottom: 12,
              }}
            >
              <Text
                style={{
                  fontSize: 18,
                  fontWeight: "600",
                  color: theme.text,
                }}
              >
                {item.nameEn}
              </Text>

              <Text
                style={{
                  fontSize: 14,
                  marginTop: 4,
                  color: theme.icon,
                }}
              >
                {item.nameSr}
              </Text>

              <View
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  marginTop: 8,
                  gap: 12,
                  flexWrap: "wrap",
                }}
              >
                <View
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                    gap: 4,
                  }}
                >
                  <MaterialIcons
                    name="local-fire-department"
                    size={18}
                    color={theme.accent}
                  />

                  <Text
                    style={{
                      color: theme.accent,
                      fontWeight: "600",
                    }}
                  >
                    {item.caloriesPer100g} kcal / 100g
                  </Text>
                </View>

                {item.proteinPer100g !== undefined && (
                  <View
                    style={{
                      flexDirection: "row",
                      alignItems: "center",
                      gap: 4,
                    }}
                  >
                    <MaterialIcons
                      name="fitness-center"
                      size={18}
                      color={theme.tint}
                    />

                    <Text
                      style={{
                        color: theme.text,
                        fontWeight: "500",
                      }}
                    >
                      {item.proteinPer100g}g protein / 100g
                    </Text>
                  </View>
                )}
              </View>
            </TouchableOpacity>
          );
        }}
      />
    </SafeAreaView>
  );
}
