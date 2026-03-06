import { FOOD_DATABASE } from "@/constants/foods";
import { Colors } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";
import { MaterialIcons } from "@expo/vector-icons";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  Animated,
  FlatList,
  Pressable,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { Swipeable } from "react-native-gesture-handler";
import { SafeAreaView } from "react-native-safe-area-context";

export default function MealCalculator() {
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme ?? "light"];

  const [query, setQuery] = useState("");
  const [grams, setGrams] = useState("");
  const [selectedFood, setSelectedFood] = useState<any>(null);
  const [mealItems, setMealItems] = useState<any[]>([]);
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [showDropdown, setShowDropdown] = useState(false);

  const filteredFoods = useMemo(() => {
    if (!query) return [];

    return FOOD_DATABASE.filter((food) => {
      const search = query.toLowerCase();
      return (
        food.nameEn.toLowerCase().includes(search) ||
        food.nameSr.toLowerCase().includes(search)
      );
    });
  }, [query]);

  const addFoodToMeal = () => {
    if (!selectedFood || !grams) return;

    const kcal = (selectedFood.caloriesPer100g * parseFloat(grams)) / 100;

    setMealItems((prev) => [
      ...prev,
      {
        ...selectedFood,
        grams: parseFloat(grams),
        kcal,
      },
    ]);

    setSelectedFood(null);
    setGrams("");
    setQuery("");
  };

  const deleteItem = (index: number) => {
    setMealItems((prev) => prev.filter((_, i) => i !== index));
  };

  const updateGrams = (index: number, newGrams: string) => {
    setMealItems((prev) =>
      prev.map((item, i) => {
        if (i !== index) return item;

        const gramsNum = parseFloat(newGrams) || 0;

        return {
          ...item,
          grams: gramsNum,
          kcal: (item.caloriesPer100g * gramsNum) / 100,
        };
      }),
    );
  };

  const clearMeal = () => {
    setMealItems([]);
    setSelectedFood(null);
    setGrams("");
  };

  const animatedValue = useRef(new Animated.Value(0)).current;
  const [displayTotal, setDisplayTotal] = useState(0);

  const totalCalories = useMemo(() => {
    return mealItems.reduce((sum, item) => sum + item.kcal, 0);
  }, [mealItems]);

  const totalProtein = useMemo(() => {
    return mealItems.reduce((sum, item) => {
      const proteinPer100g = item.proteinPer100g || 0;
      return sum + (proteinPer100g * item.grams) / 100;
    }, 0);
  }, [mealItems]);

  useEffect(() => {
    Animated.timing(animatedValue, {
      toValue: totalCalories,
      duration: 400,
      useNativeDriver: false,
    }).start();

    const listener = animatedValue.addListener(({ value }) => {
      setDisplayTotal(value);
    });

    return () => {
      animatedValue.removeListener(listener);
    };
  }, [animatedValue, totalCalories]);

  return (
    <SafeAreaView
      edges={["top", "left", "right"]}
      style={{
        flex: 1,
        backgroundColor: theme.background,
        paddingHorizontal: 20,
      }}
    >
      <Pressable style={{ flex: 1 }} onPress={() => setShowDropdown(false)}>
        {/* HEADER */}
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            gap: 8,
            marginBottom: 15,
          }}
        >
          <MaterialIcons name="restaurant" size={28} color={theme.tint} />
          <Text style={{ fontSize: 26, fontWeight: "bold", color: theme.tint }}>
            Kalkulator obroka
          </Text>
        </View>

        {/* SEARCH */}
        <View style={{ zIndex: 10 }}>
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              backgroundColor: theme.surface,
              borderRadius: 16,
              paddingHorizontal: 12,
              borderWidth: 1,
              borderColor: theme.glass,
            }}
          >
            <MaterialIcons name="search" size={20} color={theme.icon} />

            <TextInput
              placeholder="Pretraži hranu..."
              placeholderTextColor={theme.icon}
              value={query}
              onChangeText={(text) => {
                setQuery(text);
                setShowDropdown(text.length > 0);
              }}
              style={{
                flex: 1,
                padding: 12,
                color: theme.text,
              }}
            />
          </View>

          {showDropdown && filteredFoods.length > 0 && (
            <View
              style={{
                marginTop: 6,
                backgroundColor: theme.surface,
                borderRadius: 18,
                maxHeight: 220,
                borderWidth: 1,
                borderColor: theme.glass,
              }}
            >
              <FlatList
                data={filteredFoods}
                keyExtractor={(item) => item.id}
                keyboardShouldPersistTaps="handled"
                nestedScrollEnabled
                renderItem={({ item }) => (
                  <TouchableOpacity
                    onPress={() => {
                      setSelectedFood(item);
                      setQuery(item.nameEn);
                      setShowDropdown(false);
                    }}
                    style={{
                      padding: 14,
                      borderBottomWidth: 1,
                      borderBottomColor: theme.glass,
                    }}
                  >
                    <Text
                      style={{
                        color: theme.text,
                        fontWeight: "600",
                      }}
                    >
                      {item.nameEn}
                    </Text>
                  </TouchableOpacity>
                )}
              />
            </View>
          )}
        </View>

        {/* GRAMS INPUT */}
        {selectedFood && (
          <View style={{ marginTop: 15 }}>
            <Text style={{ color: theme.text }}>
              Izabrano: {selectedFood.nameEn}
            </Text>

            <TextInput
              placeholder="Unesi grame"
              placeholderTextColor={theme.icon}
              keyboardType="numeric"
              value={grams}
              onChangeText={setGrams}
              style={{
                backgroundColor: theme.surface,
                padding: 12,
                borderRadius: 14,
                marginTop: 8,
                color: theme.text,
              }}
            />

            <TouchableOpacity
              onPress={addFoodToMeal}
              style={{
                marginTop: 8,
                backgroundColor: theme.tint,
                padding: 12,
                borderRadius: 14,
                alignItems: "center",
              }}
            >
              <Text style={{ color: "#fff", fontWeight: "600" }}>
                Dodaj hranu
              </Text>
            </TouchableOpacity>
          </View>
        )}

        {/* MEAL ITEMS */}
        <FlatList
          data={mealItems}
          keyExtractor={(_, i) => i.toString()}
          contentContainerStyle={{ paddingBottom: 120, marginTop: 20 }}
          renderItem={({ item, index }) => {
            const renderRightActions = () => (
              <TouchableOpacity
                onPress={() => deleteItem(index)}
                style={{
                  backgroundColor: "red",
                  justifyContent: "center",
                  alignItems: "center",
                  width: 80,
                  borderRadius: 14,
                  marginBottom: 8,
                }}
              >
                <MaterialIcons name="delete" size={22} color="#fff" />
              </TouchableOpacity>
            );

            return (
              <Swipeable renderRightActions={renderRightActions}>
                <View
                  style={{
                    padding: 14,
                    backgroundColor: theme.surface,
                    borderRadius: 14,
                    marginBottom: 8,
                  }}
                >
                  <Text style={{ color: theme.text }}>{item.nameEn}</Text>

                  {/* EDIT GRAMS */}
                  {editingIndex === index ? (
                    <View
                      style={{
                        flexDirection: "row",
                        alignItems: "center",
                        gap: 6,
                      }}
                    >
                      <TextInput
                        autoFocus
                        keyboardType="numeric"
                        defaultValue={item.grams.toString()}
                        onChangeText={(text) => updateGrams(index, text)}
                        style={{
                          backgroundColor: theme.glass,
                          padding: 6,
                          borderRadius: 8,
                          flex: 1,
                          color: theme.text,
                        }}
                      />

                      <TouchableOpacity
                        onPress={() => setEditingIndex(null)}
                        style={{
                          backgroundColor: theme.tint,
                          padding: 6,
                          borderRadius: 8,
                        }}
                      >
                        <MaterialIcons name="check" size={18} color="#fff" />
                      </TouchableOpacity>
                    </View>
                  ) : (
                    <TouchableOpacity
                      onPress={() => setEditingIndex(index)}
                      style={{
                        flexDirection: "row",
                        alignItems: "center",
                        gap: 4,
                      }}
                    >
                      <MaterialIcons name="edit" size={16} color={theme.icon} />
                      <Text style={{ color: theme.icon }}>{item.grams} g</Text>
                    </TouchableOpacity>
                  )}

                  <Text style={{ color: theme.accent, marginTop: 4 }}>
                    {item.kcal.toFixed(1)} kcal
                  </Text>

                  {/* PROTEIN PER ITEM */}
                  {item.proteinPer100g !== undefined && (
                    <Text style={{ color: theme.text, marginTop: 2 }}>
                      Protein:{" "}
                      {((item.proteinPer100g * item.grams) / 100).toFixed(1)} g
                    </Text>
                  )}
                </View>
              </Swipeable>
            );
          }}
        />

        {/* TOTAL */}
        {mealItems.length > 0 && (
          <View style={{ marginTop: 15 }}>
            <Animated.Text
              style={{
                fontSize: 22,
                fontWeight: "bold",
                color: theme.tint,
              }}
            >
              Total: {displayTotal.toFixed(1)} kcal
            </Animated.Text>

            {/* TOTAL PROTEIN DISPLAY */}
            <Text
              style={{
                fontSize: 18,
                fontWeight: "600",
                color: theme.text,
                marginTop: 4,
              }}
            >
              Total Protein: {totalProtein.toFixed(1)} g
            </Text>

            <TouchableOpacity
              onPress={clearMeal}
              style={{
                marginTop: 10,
                backgroundColor: "red",
                padding: 12,
                borderRadius: 14,
              }}
            >
              <Text style={{ color: "#fff", textAlign: "center" }}>
                Obriši sve
              </Text>
            </TouchableOpacity>
          </View>
        )}
      </Pressable>
    </SafeAreaView>
  );
}
