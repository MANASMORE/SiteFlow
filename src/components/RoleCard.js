import React from 'react';
import { StyleSheet, View, Text, Image, TouchableOpacity } from 'react-native';

const RoleCard = ({ title, email, imageSource, roleType, onPress }) => {
  // Logic to determine specific icon size based on role
  let iconStyle = { width: 19, height: 25 }; // Default Site Engineer

  if (roleType === 'manager') {
    iconStyle = { width: 19, height: 26 };
  } else if (roleType === 'worker') {
    iconStyle = { width: 35, height: 23 };
  }

  return (
    <TouchableOpacity style={styles.roleCard} activeOpacity={0.7} onPress={onPress}>
      <View style={styles.roleIconBg}>
        <Image 
          source={imageSource} 
          style={[styles.cardImage, iconStyle]} 
          resizeMode="contain" 
        />
      </View>
      <View style={styles.roleTextContainer}>
        <Text style={styles.roleTitle}>{title}</Text>
        <Text style={styles.roleEmail}>{email}</Text>
      </View>
      <Text style={styles.chevron}>›</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  roleCard: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    borderWidth: 1.2, 
    borderColor: '#1A1A1A', 
    borderRadius: 20, 
    padding: 10, 
    marginBottom: 12,
    backgroundColor: '#FFF'
  },
  roleIconBg: { 
    width: 40, 
    height: 40, 
    backgroundColor: '#9DA3A4', 
    borderRadius: 10, 
    justifyContent: 'center', 
    alignItems: 'center' 
  },
  cardImage: { 
    // Base style, dimensions are overridden by roleType logic
  },
  roleTextContainer: { 
    flex: 1, 
    marginLeft: 15 
  },
  roleTitle: { 
    fontSize: 16, 
    fontWeight: '800', 
    color: '#1A1A1A' 
  },
  roleEmail: { 
    fontSize: 12, 
    color: '#666' 
  },
  chevron: { 
    fontSize: 24, 
    color: '#1A1A1A', 
    paddingRight: 5 
  }
});

export default RoleCard;