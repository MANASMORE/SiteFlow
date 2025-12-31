import React, { useState, useRef } from 'react';
import {
  StyleSheet,
  View,
  Text,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Image,
  Modal,
  Dimensions,
  Animated,
} from 'react-native';

const { width, height } = Dimensions.get('window');

export default function EngineerDashboard({ navigation }) {
  const [menuVisible, setMenuVisible] = useState(false);
  // Start the menu off-screen to the right
  const slideAnim = useRef(new Animated.Value(width * 0.7)).current;

  const openMenu = () => {
    setMenuVisible(true);
    Animated.timing(slideAnim, {
      toValue: 0, // Slide in to cover 70% of the screen from the right
      duration: 400,
      useNativeDriver: true,
    }).start();
  };

  const closeMenu = (callback) => {
    Animated.timing(slideAnim, {
      toValue: width * 0.7, // Slide back off-screen to the right
      duration: 350,
      useNativeDriver: true,
    }).start(() => {
      setMenuVisible(false);
      if (callback) callback();
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.mainContent}>
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollArea}>
          
          {/* Optimized Header for Icon Positioning */}
          <View style={styles.header}>
            <TouchableOpacity style={styles.menuBtn} onPress={openMenu} activeOpacity={0.7}>
              <Image 
                source={require('./assets/Burger.png')} 
                style={styles.burgerIcon}
                resizeMode="contain"
              />
            </TouchableOpacity>
          </View>

          <Text style={styles.screenTitle}>Engineer Dashboard</Text>

          {/* Profile Card */}
          <View style={[styles.card, styles.shadow]}>
            <View style={styles.profileContainer}>
              <Image source={require('./assets/circle-user-solid-full 2.png')} style={styles.avatar} resizeMode="contain" />
              <View style={styles.profileText}>
                <Text style={styles.userName}>Rajesh Kumar</Text>
                <Text style={styles.userRole}>Site Engineer</Text>
              </View>
            </View>
          </View>

          {/* Current Project */}
          <Text style={styles.sectionTitle}>Current Project</Text>
          <View style={styles.projectCard}>
            <Text style={styles.projectName}>Sunrise Apartments</Text>
            <View style={styles.locationRow}>
              <Image source={require('./assets/bx_map.png')} style={styles.locationPin} resizeMode="contain" />
              <Text style={styles.locationText}>Residential complex with 120 units</Text>
            </View>
            <View style={styles.statsRow}>
              <View><Text style={styles.statLabel}>Progress</Text><Text style={styles.progressValue}>65%</Text></View>
              <View><Text style={styles.statLabel}>Workers</Text><Text style={styles.workerValue}>85</Text></View>
            </View>
          </View>

        </ScrollView>

        {/* Floating Bottom Nav */}
        <View style={styles.bottomNav}>
          <TouchableOpacity style={styles.navItem}>
            <Image source={require('./assets/DPR.png')} style={styles.navIcon} resizeMode="contain" />
            <Text style={styles.navText}>DPR</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.navItem}>
            <Image source={require('./assets/Attend.png')} style={styles.attendIcon} resizeMode="contain" />
            <Text style={styles.navText}>Attend</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.navItem}>
            <Image source={require('./assets/Material.png')} style={styles.materialIcon} resizeMode="contain" />
            <Text style={styles.navText}>Material</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Slide-in Side Menu */}
      <Modal transparent visible={menuVisible} onRequestClose={() => closeMenu()}>
        <View style={styles.modalOverlay}>
          {/* Clickable area to close the menu */}
          <TouchableOpacity style={styles.overlayTouch} activeOpacity={1} onPress={() => closeMenu()} />

          <Animated.View style={[styles.sideMenu, { transform: [{ translateX: slideAnim }] }]}>
            <TouchableOpacity style={styles.closeBtn} onPress={() => closeMenu()}>
              <Text style={styles.closeText}>✕</Text>
            </TouchableOpacity>

            <View style={styles.menuAvatarPlaceholder} />

            <View style={styles.menuLinks}>
              <TouchableOpacity style={styles.menuLinkItem}><Text style={styles.menuLinkText}>Profile</Text></TouchableOpacity>
              <TouchableOpacity style={styles.menuLinkItem}><Text style={styles.menuLinkText}>Preferences</Text></TouchableOpacity>
              <TouchableOpacity style={styles.menuLinkItem}><Text style={styles.menuLinkText}>About</Text></TouchableOpacity>
              <TouchableOpacity 
                style={styles.menuLinkItem} 
                onPress={() => closeMenu(() => navigation.navigate('Login'))}
              >
                <Text style={styles.menuLinkText}>Logout</Text>
              </TouchableOpacity>
            </View>
          </Animated.View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFF' },
  mainContent: { flex: 1, backgroundColor: '#F2F4F5' },
  scrollArea: { 
    paddingLeft: 25, 
    paddingRight: 10, // Reduced right padding to allow burger icon to sit closer to edge
    paddingTop: 20, 
    paddingBottom: 120 
  },
  header: { 
    flexDirection: 'row', 
    justifyContent: 'flex-end', 
    alignItems: 'center', 
    marginBottom: 5, 
    marginRight: -10 // Pulls icon toward edge without disturbing text alignment below
  },
  menuBtn: { width: 110, height: 75, justifyContent: 'center', alignItems: 'center' },
  burgerIcon: { width: 102, height: 68 },
  screenTitle: { fontSize: 32, fontWeight: '900', color: '#1A1A1A', marginBottom: 25 },
  card: { backgroundColor: '#FFF', borderRadius: 20, padding: 15, marginBottom: 30 },
  shadow: { elevation: 8, shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 15, shadowOffset: { width: 0, height: 10 } },
  profileContainer: { flexDirection: 'row', alignItems: 'center' },
  avatar: { width: 59, height: 64, marginRight: 15 },
  userName: { fontSize: 22, fontWeight: '800', color: '#000' },
  userRole: { fontSize: 16, color: '#666' },
  sectionTitle: { fontSize: 20, fontWeight: '800', marginBottom: 15, color: '#1A1A1A' },
  projectCard: { backgroundColor: '#FFF', borderRadius: 24, padding: 20, marginBottom: 30 },
  projectName: { fontSize: 22, fontWeight: '900', color: '#1A1A1A' },
  locationRow: { flexDirection: 'row', alignItems: 'center', marginTop: 5, marginBottom: 20 },
  locationPin: { width: 18, height: 18, marginRight: 8 },
  locationText: { fontSize: 14, color: '#666' },
  statsRow: { flexDirection: 'row', justifyContent: 'space-between', borderTopWidth: 1, borderTopColor: '#F0F0F0', paddingTop: 15 },
  statLabel: { fontSize: 13, color: '#999', fontWeight: '600' },
  progressValue: { fontSize: 20, fontWeight: '900', color: '#D4AF37' },
  workerValue: { fontSize: 20, fontWeight: '900', color: '#1A1A1A' },
  bottomNav: { position: 'absolute', bottom: 35, flexDirection: 'row', backgroundColor: '#1A1A1A', alignSelf: 'center', borderRadius: 100, paddingVertical: 12, paddingHorizontal: 20, elevation: 10 },
  navItem: { flexDirection: 'row', alignItems: 'center', marginHorizontal: 12 },
  navIcon: { width: 14, height: 18, marginRight: 8, tintColor: '#FFF' },
  attendIcon: { width: 21, height: 16, marginRight: 8, tintColor: '#FFF' },
  materialIcon: { width: 14, height: 13, marginRight: 8, tintColor: '#FFF' },
  navText: { color: '#FFF', fontSize: 13, fontWeight: '800' },

  /* Animation and Layout Fixes for Side Menu */
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    flexDirection: 'row',
  },
  overlayTouch: {
    flex: 0.3, // Non-menu area to close
  },
  sideMenu: {
    flex: 0.7, // Menu covers 70% of width
    height: height * 0.95,
    backgroundColor: '#F2F4F5',
    alignSelf: 'center',
    borderTopLeftRadius: 50,
    borderBottomLeftRadius: 50,
    padding: 30,
    shadowColor: '#000',
    shadowOpacity: 0.25,
    shadowRadius: 10,
    elevation: 20,
    position: 'absolute',
    right: 0,
    width: width * 0.7,
  },
  closeBtn: { alignSelf: 'flex-end', padding: 10 },
  closeText: { fontSize: 22, fontWeight: 'bold', color: '#333' },
  menuAvatarPlaceholder: {
    width: 110,
    height: 110,
    borderRadius: 55,
    backgroundColor: '#C4C4C4',
    alignSelf: 'center',
    marginTop: 20,
    marginBottom: 50,
  },
  menuLinks: { marginLeft: 15 },
  menuLinkItem: { marginBottom: 30 },
  menuLinkText: { fontSize: 22, fontWeight: '800', color: '#000' },
}); 