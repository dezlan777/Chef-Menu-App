import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  Button,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Animated,
} from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

interface MealItem {
  id: number;
  name: string;
  description: string;
  category: string;
  calories: string;
}

const Stack = createNativeStackNavigator();

function HomeScreen({ navigation, route }: any) {
  const [fadeAnim] = useState(new Animated.Value(0));
  const [meals, setMeals] = useState<MealItem[]>([]);

  useEffect(() => {
    if (route.params?.newMeal) {
      setMeals((prev) => [...prev, route.params.newMeal]);
    }

    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 600,
      useNativeDriver: true,
    }).start();
  }, [route.params?.newMeal]);

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Christoffel's Menu</Text>
      <Text style={styles.subHeader}>Total meals: {meals.length}</Text>
      <Button
        title="Add New Meal"
        onPress={() => navigation.navigate("AddMeal")}
        color="#2e7d32"
      />
      <Animated.View style={{ opacity: fadeAnim, flex: 1, marginTop: 20 }}>
        {meals.length === 0 ? (
          <Text>No meals yet.</Text>
        ) : (
          <FlatList
            data={meals}
            keyExtractor={(item) => item.id.toString()}
            renderItem={({ item }) => (
              <View style={styles.card}>
                <Text style={styles.cardTitle}>{item.name}</Text>
                <Text>{item.description}</Text>
                <Text style={styles.categoryTag}>{item.category}</Text>
                <Text style={styles.calories}>Calories: {item.calories}</Text>
              </View>
            )}
          />
        )}
      </Animated.View>
    </View>
  );
}

function AddMealScreen({ navigation }: any) {
  const [mealName, setMealName] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("Breakfast");
  const [calories, setCalories] = useState("");

  const categoryOptions = ["Breakfast", "Lunch", "Dinner", "Snack"];

  const handleAdd = () => {
    if (!mealName || !description || !calories) {
      alert("Please fill in all fields");
      return;
    }

    const newMeal: MealItem = {
      id: Date.now(),
      name: mealName,
      description,
      category,
      calories,
    };

    navigation.navigate("Home", { newMeal });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Add a New Meal</Text>
      <TextInput
        style={styles.input}
        placeholder="Meal name"
        value={mealName}
        onChangeText={setMealName}
      />
      <TextInput
        style={styles.input}
        placeholder="Description"
        value={description}
        onChangeText={setDescription}
      />

      <Text style={styles.label}>Select Category:</Text>
      <View style={styles.categoryContainer}>
        {categoryOptions.map((option) => (
          <TouchableOpacity
            key={option}
            style={[
              styles.categoryButton,
              category === option && styles.selectedCategory,
            ]}
            onPress={() => setCategory(option)}
          >
            <Text
              style={[
                styles.categoryText,
                category === option && { color: "#fff" },
              ]}
            >
              {option}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <TextInput
        style={styles.input}
        placeholder="Calories (e.g. 450)"
        keyboardType="numeric"
        value={calories}
        onChangeText={setCalories}
      />

      <Button title="Save Meal" onPress={handleAdd} color="#4CAF50" />
      <View style={{ height: 10 }} />
      <Button
        title="Back to Home"
        onPress={() => navigation.navigate("Home")}
        color="#888"
      />
    </View>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="AddMeal" component={AddMealScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#f3fff2",
  },
  header: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#2e7d32",
    marginBottom: 15,
    textAlign: "center",
  },
  subHeader: {
    fontSize: 16,
    marginVertical: 10,
    fontWeight: "600",
    textAlign: "center",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 10,
    marginVertical: 5,
  },
  label: {
    marginTop: 10,
    fontWeight: "600",
  },
  categoryContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginVertical: 10,
  },
  categoryButton: {
    padding: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#ccc",
  },
  selectedCategory: {
    backgroundColor: "#2e7d32",
    borderColor: "#2e7d32",
  },
  categoryText: {
    color: "#333",
  },
  card: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 10,
    marginVertical: 6,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#2e7d32",
  },
  categoryTag: {
    marginTop: 5,
    fontStyle: "italic",
    color: "#888",
  },
  calories: {
    marginTop: 5,
  },
});
