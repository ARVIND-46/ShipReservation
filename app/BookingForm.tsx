import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  Button,
  StyleSheet,
  Alert,
  ScrollView,
  Switch,
  TouchableOpacity,
} from "react-native";
import { db } from "../firebase";
import { collection, addDoc } from "firebase/firestore";
import { useLocalSearchParams, useRouter } from "expo-router";

const BookingForm = () => {
  const { ship } = useLocalSearchParams();
  const router = useRouter();

  // Parse ship data safely
  let parsedShip = null;
  try {
    parsedShip = typeof ship === "string" ? JSON.parse(ship) : ship;
  } catch (error) {
    console.error("Error parsing ship data:", error);
  }

  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("Male");
  const [nationality, setNationality] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [accommodation, setAccommodation] = useState("eco");
  const [travelWithPet, setTravelWithPet] = useState(false);
  const [medicalCondition, setMedicalCondition] = useState("");

  const handleSubmit = async () => {
    if (!name || !age || !email || !phone || !nationality) {
      Alert.alert("Missing Info", "Please fill all required fields.");
      return;
    }

    const bookingData = {
      shipName: parsedShip?.name || "Unknown",
      route: parsedShip?.route || "Unknown",
      price: Number(parsedShip?.price) || 0,
      passengerName: name.trim(),
      passengerAge: Number(age),
      gender,
      nationality: nationality.trim(),
      email: email.trim(),
      passengerPhone: phone.trim(),
      accommodation,
      travelWithPet,
      medicalCondition,
      timestamp: new Date(),
    };

    if (isNaN(bookingData.passengerAge) || bookingData.passengerAge <= 0) {
      Alert.alert("Invalid Age", "Please enter a valid numeric age.");
      return;
    }

    try {
      // Save booking in Firestore
      const docRef = await addDoc(collection(db, "bookings"), bookingData);

      // ✅ Navigate to ETicket page with full booking info
      router.push(
        `/eticket?booking=${encodeURIComponent(
          JSON.stringify({ id: docRef.id, ...bookingData })
        )}`
      );

      Alert.alert("Booking Successful", "Your e-ticket is ready for download.");
    } catch (error) {
      console.error("Booking error:", error);
      Alert.alert("Error", "Failed to save booking. Please try again.");
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>
        Book Ship: {parsedShip?.name || "Unknown"}
      </Text>

      <TextInput
        placeholder="Name"
        value={name}
        onChangeText={setName}
        style={styles.input}
      />
      <TextInput
        placeholder="Age"
        value={age}
        onChangeText={setAge}
        style={styles.input}
        keyboardType="numeric"
      />
      <TextInput
        placeholder="Gender (Male/Female/Other)"
        value={gender}
        onChangeText={setGender}
        style={styles.input}
      />
      <TextInput
        placeholder="Nationality"
        value={nationality}
        onChangeText={setNationality}
        style={styles.input}
      />
      <TextInput
        placeholder="Email ID"
        value={email}
        onChangeText={setEmail}
        style={styles.input}
        keyboardType="email-address"
      />
      <TextInput
        placeholder="Phone Number"
        value={phone}
        onChangeText={setPhone}
        style={styles.input}
        keyboardType="phone-pad"
      />

      <Text style={{ marginBottom: 5 }}>Accommodation</Text>
      <View style={styles.accommodationContainer}>
        {["eco", "premium", "supermium"].map((option) => (
          <TouchableOpacity
            key={option}
            style={styles.radioButton}
            onPress={() => setAccommodation(option)}
          >
            <View
              style={[
                styles.radioCircle,
                accommodation === option && styles.radioSelected,
              ]}
            />
            <Text style={{ marginLeft: 5 }}>{option}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.switchContainer}>
        <Text>Traveling with Pet</Text>
        <Switch value={travelWithPet} onValueChange={setTravelWithPet} />
      </View>

      <TextInput
        placeholder="Medical Condition (if any)"
        value={medicalCondition}
        onChangeText={setMedicalCondition}
        style={[styles.input, { height: 80 }]}
        multiline
      />

      <Button title="Submit Booking" onPress={handleSubmit} />
    </ScrollView>
  );
};

export default BookingForm;

const styles = StyleSheet.create({
  container: { padding: 20 },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 12,
    marginBottom: 16,
  },
  accommodationContainer: {
    flexDirection: "row",
    marginBottom: 16,
  },
  radioButton: {
    flexDirection: "row",
    alignItems: "center",
    marginRight: 15,
  },
  radioCircle: {
    width: 18,
    height: 18,
    borderRadius: 9,
    borderWidth: 1,
    borderColor: "#000",
  },
  radioSelected: { backgroundColor: "#007ACC" },
  switchContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
});
