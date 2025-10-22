import React, { useEffect, useState } from "react";
import {
  View,
  ScrollView,
  Alert,
  ActivityIndicator,
  TextInput,
  TouchableOpacity,
  Text,
  StyleSheet,
  Modal,
  Pressable,
  FlatList,
  Animated,
  Dimensions,
  SafeAreaView,
  StatusBar,
  Image,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import ShipCard from "../components/shipcard";
import { db, auth } from "../firebase";
import { collection, getDocs, query, where } from "firebase/firestore";
import { Link, useRouter } from "expo-router";
import { onAuthStateChanged, signOut } from "firebase/auth";

const { width } = Dimensions.get("window");

export default function Ship() {
  const [ships, setShips] = useState<any[]>([]);
  const [filteredShips, setFilteredShips] = useState<any[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<any>(null);
  const [menuVisible, setMenuVisible] = useState(false);
  const [eticketVisible, setETicketVisible] = useState(false);
  const [userBookings, setUserBookings] = useState<any[]>([]);
  const [slideAnim] = useState(new Animated.Value(-width));
  const router = useRouter();

  // --- All your existing functionality remains unchanged ---

  // Fetch ships
  useEffect(() => {
    const fetchShips = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, "ships"));
        const fetchedShips: any[] = [];
        querySnapshot.forEach((doc) => {
          fetchedShips.push({ id: doc.id, ...doc.data() });
        });
        setShips(fetchedShips);
        setFilteredShips(fetchedShips);
      } catch (error) {
        console.error("Error fetching ships:", error);
        Alert.alert("Error", "Failed to load ship data");
      } finally {
        setLoading(false);
      }
    };
    fetchShips();
  }, []);

  // Listen to auth state
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  const handleSearch = (text: string) => {
    setSearch(text);
    if (text.trim() === "") {
      setFilteredShips(ships);
    } else {
      const lower = text.toLowerCase();
      const filtered = ships.filter(
        (ship) =>
          ship.name.toLowerCase().includes(lower) ||
          ship.route.toLowerCase().includes(lower)
      );
      setFilteredShips(filtered);
    }
  };

  const handleFetchBookings = async () => {
    if (!user) {
      Alert.alert("Not Logged In", "Please login to view your e-tickets.");
      return;
    }
    try {
      const q = query(
        collection(db, "bookings"),
        where("email", "==", user.email)
      );
      const snapshot = await getDocs(q);
      const bookings: any[] = [];
      snapshot.forEach((doc) => bookings.push({ id: doc.id, ...doc.data() }));
      setUserBookings(bookings);
      setETicketVisible(true);
    } catch (error) {
      console.error("Error fetching bookings:", error);
      Alert.alert("Error", "Failed to fetch bookings.");
    }
  };

  const handleLogout = () => {
    signOut(auth)
      .then(() => {
        closeMenu();
        setUser(null);
      })
      .catch((error) => {
        Alert.alert("Logout Error", error.message);
      });
  };

  const openMenu = () => {
    setMenuVisible(true);
    Animated.timing(slideAnim, {
      toValue: 0,
      duration: 300,
      useNativeDriver: true,
    }).start();
  };

  const closeMenu = () => {
    Animated.timing(slideAnim, {
      toValue: -width,
      duration: 300,
      useNativeDriver: true,
    }).start(() => setMenuVisible(false));
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#005A9C" />
        <Text style={styles.loadingText}>Loading Sailings...</Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#005A9C" />
      
      {/* --- MODAL FOR SIDE MENU --- */}
      <Modal visible={menuVisible} transparent animationType="none">
        <Pressable style={styles.modalOverlay} onPress={closeMenu}>
          <Animated.View style={[styles.sideMenu, { transform: [{ translateX: slideAnim }] }]}>
            <View style={styles.menuHeader}>
              <Image source={{ uri: 'https://i.ibb.co/W3MZbPc/ship-logo.png' }} style={styles.menuLogo} />
              <Text style={styles.menuHeaderText}>
                {user ? `Welcome, ${user.email.split('@')[0]}` : "Main Menu"}
              </Text>
            </View>
            <TouchableOpacity style={styles.menuItem} onPress={() => { closeMenu(); handleFetchBookings(); }}>
              <Ionicons name="ticket-outline" size={22} color="#4F4F4F" />
              <Text style={styles.menuText}>My E-Tickets</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.menuItem} onPress={() => { closeMenu(); router.push("/profile"); }}>
              <Ionicons name="person-circle-outline" size={22} color="#4F4F4F" />
              <Text style={styles.menuText}>My Profile</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.menuItem} onPress={() => { closeMenu(); router.push("/about"); }}>
              <Ionicons name="information-circle-outline" size={22} color="#4F4F4F" />
              <Text style={styles.menuText}>About Us</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.menuItem} onPress={() => { closeMenu(); router.push("/help"); }}>
              <Ionicons name="help-buoy-outline" size={22} color="#4F4F4F" />
              <Text style={styles.menuText}>Help & Support</Text>
            </TouchableOpacity>
            <View style={{flex: 1}} />
            {user && (
              <TouchableOpacity style={[styles.menuItem, styles.logoutButton]} onPress={handleLogout}>
                <Ionicons name="log-out-outline" size={22} color="#D32F2F" />
                <Text style={[styles.menuText, styles.logoutText]}>Logout</Text>
              </TouchableOpacity>
            )}
          </Animated.View>
        </Pressable>
      </Modal>

      {/* --- MODAL FOR E-TICKETS --- */}
      <Modal visible={eticketVisible} animationType="slide" onRequestClose={() => setETicketVisible(false)}>
        <SafeAreaView style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>Your Bookings</Text>
            <TouchableOpacity onPress={() => setETicketVisible(false)}>
              <Ionicons name="close-circle" size={28} color="#005A9C" />
            </TouchableOpacity>
          </View>
          {userBookings.length === 0 ? (
            <View style={styles.centeredContent}>
                <Text style={styles.noResultText}>You have no bookings yet.</Text>
            </View>
          ) : (
            <FlatList
              data={userBookings}
              keyExtractor={(item) => item.id}
              contentContainerStyle={{ padding: 16 }}
              renderItem={({ item }) => (
                <View style={styles.bookingCard}>
                    <Text style={styles.bookingCardTitle}>{item.shipName}</Text>
                    <Text style={styles.bookingCardDetail}>Route: {item.route}</Text>
                    <Text style={styles.bookingCardDetail}>Passenger: {item.passengerName}</Text>
                    <TouchableOpacity style={styles.viewTicketButton} onPress={() => router.push(`/eticket?bookingId=${item.id}`)}>
                        <Text style={styles.viewTicketText}>View & Download E-Ticket</Text>
                    </TouchableOpacity>
                </View>
              )}
            />
          )}
        </SafeAreaView>
      </Modal>

      {/* --- MAIN SCREEN UI --- */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.headerButton} onPress={openMenu}>
          <Ionicons name="menu" size={28} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Ship Booking</Text>
        {user ? (
            <TouchableOpacity style={styles.headerButton} onPress={() => router.push("/profile")}>
                <Ionicons name="person-circle-outline" size={28} color="#fff" />
            </TouchableOpacity>
        ) : (
          <Link href="/auth/login" asChild>
            <TouchableOpacity>
              <Text style={styles.loginText}>Login</Text>
            </TouchableOpacity>
          </Link>
        )}
      </View>

      <View style={styles.searchContainer}>
        <Ionicons name="search" size={20} color="#999" style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search ships or destinations..."
          placeholderTextColor="#999"
          value={search}
          onChangeText={handleSearch}
        />
      </View>
      
      <Text style={styles.listTitle}>Available Sailings</Text>

      <FlatList
        data={filteredShips}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 16 }}
        renderItem={({ item }) => (
          <ShipCard
            name={item.name}
            route={item.route}
            price={item.price}
            seatsAvailable={item.seatsAvailable}
            startDate={item.startDate}
            endDate={item.endDate}
          />
        )}
        ListEmptyComponent={
          <View style={styles.centeredContent}>
            <Text style={styles.noResultText}>No ships found for your search 🚢</Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

// --- NEW PROFESSIONAL STYLES ---
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F4F7FC" },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#005A9C',
    paddingHorizontal: 16,
    paddingTop: 40, // Increased top padding for more space
    paddingBottom: 12,
  },
  headerTitle: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
  },
  headerButton: {
    padding: 5,
  },
  loginText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 12,
    margin: 16,
    paddingHorizontal: 12,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    height: 48,
    fontSize: 16,
    color: '#333',
  },
  listTitle: {
      fontSize: 18,
      fontWeight: 'bold',
      color: '#333',
      marginHorizontal: 16,
      marginBottom: 10,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F4F7FC",
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
    color: '#005A9C',
  },
  centeredContent: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      padding: 20,
  },
  noResultText: {
    textAlign: "center",
    color: "#666",
    fontSize: 16,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
  },
  sideMenu: {
    width: width * 0.75,
    height: "100%",
    backgroundColor: "#fff",
    paddingTop: 50,
    paddingHorizontal: 20,
  },
  menuHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#EEE',
    marginBottom: 20,
  },
  menuLogo: {
      width: 40,
      height: 40,
      borderRadius: 20,
      marginRight: 12,
  },
  menuHeaderText: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#005A9C",
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
  },
  menuText: {
    fontSize: 18,
    color: "#333",
    marginLeft: 15,
  },
  logoutButton: {
      borderTopWidth: 1,
      borderTopColor: '#EEE',
      marginTop: 'auto',
      marginBottom: 20,
  },
  logoutText: {
      color: '#D32F2F',
  },
  modalContainer: {
    flex: 1,
    backgroundColor: '#F4F7FC',
  },
  modalHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: 16,
      borderBottomWidth: 1,
      borderBottomColor: '#E0E0E0',
  },
  modalTitle: {
      fontSize: 20,
      fontWeight: 'bold',
      color: '#005A9C',
  },
  bookingCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.15,
    shadowRadius: 2,
  },
  bookingCardTitle: {
      fontSize: 16,
      fontWeight: 'bold',
      color: '#333',
  },
  bookingCardDetail: {
      fontSize: 14,
      color: '#666',
      marginTop: 4,
  },
  viewTicketButton: {
      marginTop: 12,
      backgroundColor: '#005A9C',
      paddingVertical: 10,
      borderRadius: 8,
      alignItems: 'center',
  },
  viewTicketText: {
      color: '#fff',
      fontWeight: 'bold',
      fontSize: 14,
  }
});