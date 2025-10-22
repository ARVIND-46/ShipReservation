import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
} from 'react-native';

// Import your Firebase config and functions
import { doc, setDoc, getDoc } from 'firebase/firestore';
import { onAuthStateChanged, User } from 'firebase/auth';
import { db, auth } from '../firebase'; // Make sure the path to firebase.js is correct

export default function Profile() {
  const [user, setUser] = useState<User | null>(null);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');

  // State to toggle between view and edit mode
  const [isEditing, setIsEditing] = useState(false);
  // State to show a loader while data is being fetched or saved
  const [loading, setLoading] = useState(true);

  // Effect to listen for auth state changes and fetch user data
  useEffect(() => {
    // onAuthStateChanged returns an unsubscribe function
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if (currentUser) {
        setUser(currentUser);
        // Now fetch the profile from Firestore
        const docRef = doc(db, 'profiles', currentUser.uid);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
          // If profile exists, populate the state
          const data = docSnap.data();
          setName(data.name || '');
          setPhone(data.phone || '');
          setAddress(data.address || '');
        }
        // If doc doesn't exist, the fields will be empty, ready for editing.
      } else {
        setUser(null);
      }
      setLoading(false);
    });

    // Cleanup subscription on component unmount
    return () => unsubscribe();
  }, []);

  // Function to handle saving the profile data to Firestore
  const handleSaveProfile = async () => {
    if (!user) {
      Alert.alert('Error', 'You must be logged in to save your profile.');
      return;
    }

    setLoading(true);
    try {
      const docRef = doc(db, 'profiles', user.uid);
      // setDoc will create the document if it doesn't exist, or update it if it does
      await setDoc(
        docRef,
        {
          name: name,
          phone: phone,
          address: address,
          email: user.email, // Good to store the email for reference
        },
        { merge: true } // merge: true prevents overwriting other fields
      );

      Alert.alert('Success', 'Profile updated successfully!');
      setIsEditing(false); // Switch back to view mode after saving
    } catch (error) {
      console.error('Error saving profile: ', error);
      Alert.alert('Error', 'Could not update profile. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // If loading, show an activity indicator
  if (loading) {
    return (
      <View style={styles.loaderContainer}>
        <ActivityIndicator size="large" color="#003366" />
      </View>
    );
  }

  // If no user is logged in, prompt them to log in
  if (!user) {
    return (
      <View style={styles.container}>
        <Text style={styles.infoText}>Please log in to view your profile.</Text>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.headline}>My Profile</Text>

      {/* Email (Read-only) */}
      <View style={styles.fieldContainer}>
        <Text style={styles.label}>Email</Text>
        <Text style={styles.value}>{user.email}</Text>
      </View>

      {/* Full Name */}
      <View style={styles.fieldContainer}>
        <Text style={styles.label}>Full Name</Text>
        {isEditing ? (
          <TextInput
            value={name}
            onChangeText={setName}
            style={styles.input}
            placeholder="Enter your full name"
          />
        ) : (
          <Text style={styles.value}>{name || 'Not set'}</Text>
        )}
      </View>

      {/* Phone Number */}
      <View style={styles.fieldContainer}>
        <Text style={styles.label}>Phone Number</Text>
        {isEditing ? (
          <TextInput
            value={phone}
            onChangeText={setPhone}
            style={styles.input}
            placeholder="Enter your phone number"
            keyboardType="phone-pad"
          />
        ) : (
          <Text style={styles.value}>{phone || 'Not set'}</Text>
        )}
      </View>

      {/* Address */}
      <View style={styles.fieldContainer}>
        <Text style={styles.label}>Address</Text>
        {isEditing ? (
          <TextInput
            value={address}
            onChangeText={setAddress}
            style={[styles.input, styles.textArea]}
            placeholder="Enter your address"
            multiline
          />
        ) : (
          <Text style={styles.value}>{address || 'Not set'}</Text>
        )}
      </View>

      {/* Action Button */}
      <TouchableOpacity
        onPress={isEditing ? handleSaveProfile : () => setIsEditing(true)}
        style={styles.button}
      >
        <Text style={styles.buttonText}>{isEditing ? 'Save Profile' : 'Edit Profile'}</Text>
      </TouchableOpacity>

      {/* Cancel Button (only shown when editing) */}
      {isEditing && (
        <TouchableOpacity
          onPress={() => setIsEditing(false)}
          style={[styles.button, styles.cancelButton]}
        >
          <Text style={[styles.buttonText, styles.cancelButtonText]}>Cancel</Text>
        </TouchableOpacity>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 25,
    backgroundColor: '#f0f8ff',
  },
  loaderContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f0f8ff',
  },
  headline: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#003366',
    textAlign: 'center',
    marginBottom: 30,
  },
  fieldContainer: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#004c99',
    marginBottom: 8,
  },
  value: {
    fontSize: 16,
    color: '#333',
    paddingVertical: 12,
    paddingHorizontal: 10,
    backgroundColor: '#fff',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ddd',
    overflow: 'hidden', // Ensures text stays within rounded corners
  },
  input: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#0077b6',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    color: '#333',
  },
  textArea: {
    height: 100,
    textAlignVertical: 'top',
  },
  button: {
    backgroundColor: '#00509e',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 20,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  cancelButton: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: '#00509e',
    marginTop: 10,
  },
  cancelButtonText: {
    color: '#00509e',
  },
  infoText: {
    textAlign: 'center',
    fontSize: 18,
    color: '#333',
    marginTop: 50,
  },
});
