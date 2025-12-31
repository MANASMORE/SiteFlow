import React, { useState, useRef } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
  Image,
  Animated,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';

export default function RegisterScreen({ navigation }) {
  const navigationHook = useNavigation();

  const [selectedRole, setSelectedRole] = useState('Select your Role*');
  const [isExpanded, setIsExpanded] = useState(false);

  // Animation Values
  const dropdownHeight = useRef(new Animated.Value(0)).current;
  const iconRotation = useRef(new Animated.Value(0)).current;

  const roles = ['Worker', 'Site Engineer', 'Manager'];

  // Interpolate rotation from 0 to 1 into 0deg to 180deg
  const iconRotationValue = iconRotation.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '180deg'],
  });

  const toggleDropdown = () => {
    if (isExpanded) {
      Animated.parallel([
        Animated.timing(dropdownHeight, {
          toValue: 0,
          duration: 300,
          useNativeDriver: false,
        }),
        Animated.timing(iconRotation, {
          toValue: 0,
          duration: 300,
          useNativeDriver: false,
        }),
      ]).start(() => setIsExpanded(false));
    } else {
      setIsExpanded(true);
      Animated.parallel([
        Animated.timing(dropdownHeight, {
          toValue: 150, // Height for 3 items
          duration: 300,
          useNativeDriver: false,
        }),
        Animated.timing(iconRotation, {
          toValue: 1,
          duration: 300,
          useNativeDriver: false,
        }),
      ]).start();
    }
  };

  const handleSelect = (role) => {
    setSelectedRole(role);
    Animated.parallel([
      Animated.timing(dropdownHeight, {
        toValue: 0,
        duration: 300,
        useNativeDriver: false,
      }),
      Animated.timing(iconRotation, {
        toValue: 0,
        duration: 300,
        useNativeDriver: false,
      }),
    ]).start(() => setIsExpanded(false));
  };

  const handleRegisterPress = () => {
    navigationHook.navigate('EngineerDashboard');
  };

  const handleLoginPress = () => {
    navigationHook.navigate('Login');
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.mainCard}>
        <ScrollView 
          contentContainerStyle={styles.scrollArea} 
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {/* Header */}
          <View style={styles.header}>
            <Image 
              source={require('./assets/logo.png')} 
              style={styles.logoImage} 
              resizeMode="contain" 
            />
            <Text style={styles.brandName}>SiteFlow</Text>
            <Text style={styles.subBrand}>Construction Field Management</Text>
          </View>

          <Text style={styles.screenTitle}>Create Your Account</Text>

          {/* Form Inputs */}
          <View style={styles.inputSection}>
            <TextInput style={styles.inputField} placeholder="Full Name*" placeholderTextColor="#A0A0A0" />
            <TextInput style={styles.inputField} placeholder="Mobile Number*" keyboardType="phone-pad" placeholderTextColor="#A0A0A0" />
            <TextInput style={styles.inputField} placeholder="Email*" keyboardType="email-address" placeholderTextColor="#A0A0A0" />
            <TextInput style={styles.inputField} placeholder="Password*" secureTextEntry placeholderTextColor="#A0A0A0" />
            <TextInput style={styles.inputField} placeholder="Confirm Password*" secureTextEntry placeholderTextColor="#A0A0A0" />
            
            {/* Dropdown Section */}
            <View style={styles.dropdownContainer}>
              <TouchableOpacity 
                style={[
                  styles.dropdownField, 
                  isExpanded && styles.dropdownFieldExpanded
                ]} 
                activeOpacity={0.7}
                onPress={toggleDropdown}
              >
                <Text style={[
                  styles.dropdownText, 
                  { color: selectedRole === 'Select your Role*' ? '#A0A0A0' : '#000' }
                ]}>
                  {selectedRole}
                </Text>
                <Animated.Image
                  source={require('./assets/circle-chevron-down-solid-full 1.png')}
                  style={[styles.dropdownIcon, { transform: [{ rotate: iconRotationValue }] }]}
                  resizeMode="contain"
                />
              </TouchableOpacity>

              {/* Animated Expandable List */}
              <Animated.View style={[styles.expandableList, { height: dropdownHeight }]}>
                {roles.map((item, index) => (
                  <TouchableOpacity
                    key={index}
                    style={styles.listItem}
                    onPress={() => handleSelect(item)}
                  >
                    <Text style={styles.listItemText}>{item}</Text>
                  </TouchableOpacity>
                ))}
              </Animated.View>
            </View>
          </View>

          <TouchableOpacity style={styles.registerBtn} activeOpacity={0.8} onPress={handleRegisterPress}>
            <Text style={styles.registerBtnText}>Register</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.loginLink}
            onPress={handleLoginPress}
          >
            <Text style={styles.loginLinkText}>
              Already have an account? <Text style={styles.loginBold}>Login</Text>
            </Text>
          </TouchableOpacity>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFF' },
  mainCard: { flex: 1, backgroundColor: '#FFF' },
  scrollArea: { paddingHorizontal: 35, paddingTop: 15, paddingBottom: 60, alignItems: 'center' },
  header: { alignItems: 'center', marginBottom: 15 },
  logoImage: { width: 85, height: 75, marginBottom: 5 }, 
  brandName: { fontSize: 34, fontWeight: '900', color: '#1A1A1A', letterSpacing: -1 },
  subBrand: { fontSize: 13, fontWeight: '600', color: '#333', textAlign: 'center' },
  screenTitle: { fontSize: 24, fontWeight: '800', color: '#1A1A1A', marginBottom: 20 },
  inputSection: { width: '100%' },
  inputField: { 
    width: '100%', height: 50, borderWidth: 1.2, borderColor: '#1A1A1A', 
    borderRadius: 15, paddingHorizontal: 20, marginBottom: 12, fontSize: 15, color: '#000'
  },
  
  dropdownContainer: {
    width: '100%',
    marginBottom: 20,
    zIndex: 10,
  },
  dropdownField: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
    height: 50,
    borderWidth: 1.2,
    borderColor: '#1A1A1A',
    borderRadius: 15,
    paddingHorizontal: 20,
    backgroundColor: '#FFF',
  },
  dropdownFieldExpanded: {
    borderBottomLeftRadius: 0,
    borderBottomRightRadius: 0,
    borderBottomWidth: 0, // This removes the line between the box and the list
  },
  dropdownText: { fontSize: 15, fontWeight: '500' },
  dropdownIcon: { width: 22, height: 22 },

  expandableList: {
    width: '100%',
    borderWidth: 1.2,
    borderColor: '#1A1A1A',
    borderTopWidth: 0, // Removes double border at the junction
    borderBottomLeftRadius: 15,
    borderBottomRightRadius: 15,
    backgroundColor: '#FFF',
    overflow: 'hidden',
    marginTop: -1.2, // Tiny overlap to hide any rendering gaps
  },
  listItem: {
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderTopWidth: 0.5,
    borderTopColor: '#EEE',
  },
  listItemText: {
    fontSize: 15,
    color: '#333',
    fontWeight: '500',
  },

  registerBtn: { 
    backgroundColor: '#000', 
    width: '100%', 
    height: 56, 
    borderRadius: 15, 
    justifyContent: 'center', 
    alignItems: 'center', 
    marginTop: 45, // Keeps button lower as requested earlier
    marginBottom: 20 
  },
  registerBtnText: { color: '#FFF', fontSize: 18, fontWeight: '800' },
  loginLink: { padding: 10 },
  loginLinkText: { fontSize: 14, color: '#1A1A1A' },
  loginBold: { fontWeight: '900' }
});