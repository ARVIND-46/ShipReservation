import React from "react";
import { View, Text, StyleSheet, ScrollView, Image, SafeAreaView, StatusBar } from "react-native";
import { Ionicons } from '@expo/vector-icons';

// A simple component for feature items to keep the main component clean
const FeatureItem = ({ icon, title, text }: { icon: any; title: string; text: string }) => (
  <View style={styles.featureItem}>
    <Ionicons name={icon} size={28} color="#005A9C" style={styles.featureIcon} />
    <View style={styles.featureTextContainer}>
      <Text style={styles.featureTitle}>{title}</Text>
      <Text style={styles.featureText}>{text}</Text>
    </View>
  </View>
);

export default function About() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#F4F7FC" />
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.header}>
          <Image
            source={{ uri: "https://i.ibb.co/W3MZbPc/ship-logo.png" }}
            style={styles.logo}
          />
          <Text style={styles.headline}>Your Gateway to the Seas</Text>
          <Text style={styles.subHeadline}>Simplifying your journey, one voyage at a time.</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>About Our Mission</Text>
          <Text style={styles.text}>
            Welcome aboard! We are <Text style={styles.brand}>ShipTicketReservation</Text>, a team passionate about making sea travel simple and accessible for everyone.
          </Text>
          <Text style={styles.text}>
            We believe the journey is just as important as the destination. That’s why we created a platform where you can easily find, compare, and book your ferry or ship tickets without any hassle.
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Why Sail With Us?</Text>
          <FeatureItem
            icon="search-circle-outline"
            title="Find Your Perfect Trip"
            text="From budget-friendly seats to comfortable cabins, we have options for every traveler."
          />
          <FeatureItem
            icon="timer-outline"
            title="Book in Minutes"
            text="Our simple, step-by-step process means your tickets are just a few clicks away."
          />
          <FeatureItem
            icon="shield-checkmark-outline"
            title="Travel with Confidence"
            text="We partner with trusted operators to ensure you have a safe and pleasant journey."
          />
          <FeatureItem
            icon="phone-portrait-outline"
            title="Manage on the Go"
            text="Your tickets and trip details are always available online, right when you need them."
          />
        </View>
        
        <Text style={styles.closingText}>
            Ready to set sail? We're here to help you find your way across the waves.
        </Text>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F4F7FC',
  },
  container: {
    paddingVertical: 20,
    paddingHorizontal: 16,
  },
  header: {
    alignItems: 'center',
    marginBottom: 24,
  },
  logo: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 16,
  },
  headline: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#003366',
    textAlign: 'center',
  },
  subHeadline: {
    fontSize: 16,
    color: '#555',
    textAlign: 'center',
    marginTop: 4,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#005A9C',
    marginBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#EEE',
    paddingBottom: 8,
  },
  brand: {
    color: '#005A9C',
    fontWeight: 'bold',
  },
  text: {
    fontSize: 16,
    lineHeight: 24,
    color: '#333',
    marginBottom: 12,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  featureIcon: {
    marginRight: 16,
  },
  featureTextContainer: {
    flex: 1,
  },
  featureTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 2,
  },
  featureText: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
  closingText: {
    fontSize: 16,
    textAlign: 'center',
    color: '#555',
    marginTop: 10,
    paddingHorizontal: 20,
  },
});
