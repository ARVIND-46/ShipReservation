import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, Image } from "react-native";
import { Link } from "expo-router";
import { Ionicons } from '@expo/vector-icons';

type ShipCardProps = {
  name: string;
  route: string;
  price: number;
  seatsAvailable: number;
  startDate: string;
  endDate: string;
};

// A small helper component to render details with icons
const DetailItem = ({ icon, text }: { icon: any; text: string | number }) => (
  <View style={styles.detailItem}>
    <Ionicons name={icon} size={16} color="#666" style={styles.detailIcon} />
    <Text style={styles.detailText}>{text}</Text>
  </View>
);

const ShipCard: React.FC<ShipCardProps> = ({
  name,
  route,
  price,
  seatsAvailable,
  startDate,
  endDate,
}) => {
  // All your existing logic for passing data remains unchanged
  const shipData = JSON.stringify({
    name,
    route,
    price,
    seatsAvailable,
    startDate,
    endDate,
  });

  return (
    <Link
      href={{
        pathname: "/BookingForm",
        params: { ship: shipData },
      }}
      asChild
    >
      <TouchableOpacity style={styles.card}>
        {/* Image on the left side */}
        <Image 
          source={require("../assets/images/shipcardimg.jpg")} 
          style={styles.image}
        />
        
        {/* Container for all the text details */}
        <View style={styles.infoContainer}>
          <Text style={styles.name}>{name}</Text>
          
          <View style={styles.routeContainer}>
            <Ionicons name="location-outline" size={14} color="#555" />
            <Text style={styles.route}>{route}</Text>
          </View>

          {/* Details section */}
          <View style={styles.detailsContainer}>
            <DetailItem icon="people-outline" text={`${seatsAvailable} Seats`} />
            <DetailItem icon="calendar-outline" text={`Boarding: ${startDate}`} />
            <DetailItem icon="time-outline" text={`Departure: ${endDate}`} />
          </View>
          
          {/* Price displayed prominently at the bottom */}
          <View style={styles.priceContainer}>
            <Text style={styles.price}>₹{price}</Text>
            <Text style={styles.priceLabel}>/ person</Text>
          </View>
        </View>
      </TouchableOpacity>
    </Link>
  );
};

export default ShipCard;

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    borderRadius: 16,
    marginVertical: 8,
    flexDirection: 'row', // Align image and text side-by-side
    alignItems: 'center', // Vertically center the content
    padding: 12,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  image: {
    width: 90,
    height: 90,
    borderRadius: 12,
    marginRight: 12,
  },
  infoContainer: {
    flex: 1, // Take up the remaining space
    justifyContent: 'space-between',
  },
  name: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#1C2A3A", // A darker, more professional blue/black
  },
  routeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 4,
  },
  route: {
    fontSize: 14,
    color: "#555",
    marginLeft: 4,
  },
  detailsContainer: {
    marginTop: 4,
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 2,
  },
  detailIcon: {
    marginRight: 6,
  },
  detailText: {
    fontSize: 13,
    color: "#444",
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    marginTop: 6,
  },
  price: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#005A9C",
  },
  priceLabel: {
    fontSize: 12,
    color: '#666',
    marginLeft: 4,
    marginBottom: 2,
  },
});