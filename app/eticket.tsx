import React, { useEffect, useState } from "react";
import { View, Text, Button, StyleSheet, ScrollView, Image } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import * as Print from "expo-print";
import * as Sharing from "expo-sharing";
import QRCode from "react-native-qrcode-svg";
import { Asset } from "expo-asset";

export default function ETicket() {
  const router = useRouter();
  const { booking } = useLocalSearchParams();

  const [logoUri, setLogoUri] = useState<string | null>(null);
  const [bgUri, setBgUri] = useState<string | null>(null);

  let bookingData = null;
  try {
    bookingData = booking ? JSON.parse(booking as string) : null;
  } catch (error) {
    console.error("Error parsing booking:", error);
  }

  // Preload images
  useEffect(() => {
    const loadAssets = async () => {
      const logoAsset = Asset.fromModule(require("../assets/images/pdflogo.jpg"));
      const bgAsset = Asset.fromModule(require("../assets/images/pdfbackground.jpg"));
      await logoAsset.downloadAsync();
      await bgAsset.downloadAsync();
      setLogoUri(logoAsset.localUri || logoAsset.uri);
      setBgUri(bgAsset.localUri || bgAsset.uri);
    };
    loadAssets();
  }, []);

  if (!bookingData) {
    return (
      <View style={styles.center}>
        <Text style={{ fontSize: 18 }}>No booking data found ❌</Text>
        <Button title="Go Back" onPress={() => router.back()} />
      </View>
    );
  }

  const {
    id,
    passengerName,
    passengerAge,
    gender,
    nationality,
    email,
    passengerPhone,
    shipName,
    route,
    price,
    accommodation,
    travelWithPet,
    medicalCondition,
    timestamp,
  } = bookingData;

  const formattedDate = new Date(timestamp?.seconds * 1000 || timestamp).toLocaleString();

  const qrData = `BookingID: ${id}\nName: ${passengerName}\nShip: ${shipName}\nRoute: ${route}\nPrice: ₹${price}`;

  const generatePDF = async () => {
    const html = `
      <html>
        <head>
          <style>
            body {
              font-family: Arial, sans-serif;
              padding: 30px;
              background: ${bgUri ? `url('${bgUri}') no-repeat center center fixed; background-size: cover;` : "white"};
              color: #333;
            }
            .ticket {
              background: rgba(255,255,255,0.9);
              border-radius: 12px;
              padding: 25px;
              box-shadow: 0 0 10px rgba(0,0,0,0.1);
            }
            h1 {
              text-align: center;
              color: #003366;
            }
            .logo {
              display: block;
              margin: 0 auto 15px auto;
              width: 100px;
              height: auto;
            }
            table {
              width: 100%;
              border-collapse: collapse;
              margin-top: 15px;
            }
            td {
              padding: 8px;
              font-size: 14px;
            }
            .qr {
              text-align: center;
              margin-top: 20px;
            }
            footer {
              text-align: center;
              margin-top: 25px;
              font-size: 12px;
              color: #666;
            }
          </style>
        </head>
        <body>
          <div class="ticket">
            ${logoUri ? `<img src="${logoUri}" class="logo" />` : ""}
            <h1>SHIP E-TICKET</h1>
            <table>
              <tr><td><b>Passenger:</b></td><td>${passengerName}</td></tr>
              <tr><td><b>Age:</b></td><td>${passengerAge}</td></tr>
              <tr><td><b>Gender:</b></td><td>${gender}</td></tr>
              <tr><td><b>Nationality:</b></td><td>${nationality}</td></tr>
              <tr><td><b>Email:</b></td><td>${email}</td></tr>
              <tr><td><b>Phone:</b></td><td>${passengerPhone}</td></tr>
              <tr><td><b>Ship Name:</b></td><td>${shipName}</td></tr>
              <tr><td><b>Route:</b></td><td>${route}</td></tr>
              <tr><td><b>Accommodation:</b></td><td>${accommodation}</td></tr>
              <tr><td><b>Travel With Pet:</b></td><td>${travelWithPet ? "Yes" : "No"}</td></tr>
              <tr><td><b>Medical Condition:</b></td><td>${medicalCondition || "None"}</td></tr>
              <tr><td><b>Price:</b></td><td>₹${price}</td></tr>
              <tr><td><b>Booking Date:</b></td><td>${formattedDate}</td></tr>
              <tr><td><b>Booking ID:</b></td><td>${id}</td></tr>
            </table>
            <div class="qr">
              <img src="https://api.qrserver.com/v1/create-qr-code/?data=${encodeURIComponent(qrData)}&size=130x130" />
            </div>
            <footer>Thank you for choosing our service. Have a safe journey! 🚢</footer>
          </div>
        </body>
      </html>
    `;

    const { uri } = await Print.printToFileAsync({ html });
    await Sharing.shareAsync(uri);
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Image
        source={{ uri: logoUri || "https://i.ibb.co/W3MZbPc/ship-logo.png" }}
        style={styles.logo}
      />
      <Text style={styles.title}>E-Ticket</Text>

      <Text style={styles.text}>Ship: {shipName}</Text>
      <Text style={styles.text}>Route: {route}</Text>
      <Text style={styles.text}>Passenger: {passengerName}</Text>
      <Text style={styles.text}>Price: ₹{price}</Text>

      <View style={{ marginVertical: 15 }}>
        <QRCode value={qrData} size={130} />
      </View>

      <Button title="Download PDF" onPress={generatePDF} />
      <Button title="Back" onPress={() => router.back()} color="#555" />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 25,
    backgroundColor: "#f0f8ff",
    alignItems: "center",
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#003366",
    marginBottom: 10,
  },
  text: {
    fontSize: 16,
    marginBottom: 6,
  },
  logo: {
    width: 100,
    height: 100,
    marginBottom: 15,
  },
});
