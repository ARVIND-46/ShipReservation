import React from "react";
import { View, Text, StyleSheet, ScrollView, Image, Linking } from "react-native";

export default function Help() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* A simple help icon, like a lifebuoy, fits the theme */}
      <Image
        source={{ uri: "https://i.ibb.co/g6K62sR/help-icon.png" }}
        style={styles.logo}
      />

      <Text style={styles.headline}>Help & Support</Text>
      <Text style={styles.subHeadline}>
        Have questions? We’re here to help. Find answers to common queries below.
      </Text>

      {/* --- FAQ Section --- */}
      <View style={styles.faqContainer}>
        <Text style={styles.question}>How do I book a ticket?</Text>
        <Text style={styles.answer}>
          Booking is easy! Just follow these simple steps:
          {"\n"}1. Use the search bar to enter your origin, destination, and travel date.
          {"\n"}2. Select a sailing that works for you.
          {"\n"}3. Add passenger details and choose your seats or cabin.
          {"\n"}4. Complete the payment through our secure gateway.
          {"\n"}Your e-ticket will be instantly sent to your registered email!
        </Text>

        <Text style={styles.question}>Can I cancel my booking?</Text>
        <Text style={styles.answer}>
          Yes, you can cancel your booking through the 'My Bookings' section in your account. Please be aware that refunds are subject to our cancellation policy, which depends on how far in advance you cancel.
        </Text>

        <Text style={styles.question}>What ID proof is required for travel?</Text>
        <Text style={styles.answer}>
          All passengers must carry a valid government-issued photo ID at the time of boarding. Accepted IDs include Aadhaar Card, Passport, Voter ID, or Driving License. The name on the ID must match the name on the ticket.
        </Text>

        <Text style={styles.question}>How do I contact customer support?</Text>
        <Text style={styles.answer}>
          If you need further assistance, our support team is ready to help. You can email us at{' '}
          <Text
            style={styles.link}
          >
            arvind31102003@gmail.com
          </Text>
          , call us at{' '}
          <Text
            style={styles.link}
          >
            +91-73584664746
          </Text>
          , or visit our official website at{' '}
          <Text
            style={styles.link}
            onPress={() => Linking.openURL('https://portfolio-2025-git-main-arvind-46s-projects.vercel.app/')}
          >
            www.arviBulidersite.com
          </Text>.
        </Text>
      </View>

      <Text style={styles.closing}>
        We wish you a safe and pleasant journey!
      </Text>
    </ScrollView>
  );
}

// Styles are adapted from your 'About' page for consistency
const styles = StyleSheet.create({
  container: {
    padding: 25,
    backgroundColor: "#f0f8ff",
  },
  logo: {
    width: 100,
    height: 100,
    alignSelf: "center",
    marginBottom: 20,
  },
  headline: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#003366",
    textAlign: "center",
    marginBottom: 10,
  },
  subHeadline: {
    fontSize: 16,
    color: "#333",
    textAlign: "center",
    marginBottom: 25,
  },
  faqContainer: {
    backgroundColor: "#ffffff",
    borderRadius: 8,
    padding: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  question: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#004c99",
    marginBottom: 8,
  },
  answer: {
    fontSize: 15,
    lineHeight: 24,
    color: "#333",
    marginBottom: 20,
    textAlign: "justify",
  },
  closing: {
    fontSize: 16,
    textAlign: "center",
    marginTop: 25,
    color: "#333",
  },
  highlight: {
    fontWeight: "bold",
    color: "#00509e",
  },
  link: {
    fontWeight: 'bold',
    color: '#00509e',
    textDecorationLine: 'underline',
  },
});