import React from 'react';
import {
  StyleSheet,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
  Image
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import RoleCard from '../../components/RoleCard';

export default function LoginScreen() {
  const navigation = useNavigation();

  const handleSiteEngineerPress = () => {
    navigation.navigate('EngineerDashboard');
  };

  const handleRegisterPress = () => {
    navigation.navigate('Register');
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.mainCard}>
        <ScrollView contentContainerStyle={styles.scrollArea} showsVerticalScrollIndicator={false}>
          
          <View style={styles.header}>
            <Image 
              source={require('./assets/logo.png')} 
              style={styles.logoImage} 
              resizeMode="contain" 
              progressiveRenderingEnabled={true}
            />
            <Text style={styles.brandName}>SiteFlow</Text>
            <Text style={styles.subBrand}>Construction Field Management</Text>
          </View>

          <View style={styles.inputSection}>
            <View style={styles.inputWrapper}>
              <View style={styles.iconContainer}>
                <Image 
                  source={require('./assets/Email.png')} 
                  style={styles.emailIcon} 
                  resizeMode="contain"
                  progressiveRenderingEnabled={true}
                />
              </View>
              <TextInput style={styles.inputField} placeholder="Email" placeholderTextColor="#A0A0A0" />
            </View>
            
            <View style={styles.inputWrapper}>
              <View style={styles.iconContainer}>
                <Image 
                  source={require('./assets/Password.png')} 
                  style={styles.passwordIcon} 
                  resizeMode="contain" 
                  progressiveRenderingEnabled={true}
                />
              </View>
              <TextInput style={styles.inputField} placeholder="Password" secureTextEntry placeholderTextColor="#A0A0A0" />
            </View>
          </View>

          <TouchableOpacity style={styles.loginBtn} activeOpacity={0.8}>
            <Text style={styles.loginBtnText}>Login</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.registerLink} activeOpacity={0.6} onPress={handleRegisterPress}>
            <Text style={styles.registerLinkText}>
              New to SiteFlow? <Text style={styles.registerBold}>Register Here</Text>
            </Text>
          </TouchableOpacity>

          <View style={styles.roleList}>
            <RoleCard
              title="Site Engineer"
              email="engineer@site.com"
              imageSource={require('./assets/Site_Engineer.png')}
              roleType="engineer" // Applies 19x25
              onPress={handleSiteEngineerPress}
            />
            <RoleCard 
              title="Manager" 
              email="manager@site.com" 
              imageSource={require('./assets/Manager.png')} 
              roleType="manager"  // Applies 19x26
            />
            <RoleCard 
              title="Worker" 
              email="worker@site.com" 
              imageSource={require('./assets/Worker.png')} 
              roleType="worker"   // Applies 35x23
            />
          </View>

        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFF' },
  mainCard: { 
    flex: 1, 
    backgroundColor: '#FFF', 
    marginHorizontal: 0, 
    marginVertical: 0,   
    borderRadius: 0,     
    overflow: 'hidden' 
  },
  scrollArea: { paddingHorizontal: 25, paddingTop: 45, paddingBottom: 30, alignItems: 'center' },
  header: { alignItems: 'center', marginBottom: 35 },
  logoImage: { width: 96, height: 86, marginBottom: 12 }, 
  brandName: { fontSize: 38, fontWeight: '900', color: '#1A1A1A', letterSpacing: -1 },
  subBrand: { fontSize: 13, fontWeight: '600', color: '#333', textAlign: 'center' },
  inputSection: { width: '100%', marginTop: 10 },
  inputWrapper: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    borderWidth: 1.2, 
    borderColor: '#1A1A1A', 
    borderRadius: 15, 
    height: 60, 
    paddingHorizontal: 16, 
    marginBottom: 14, 
    backgroundColor: '#FFF' 
  },
  iconContainer: {
    width: 35,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  emailIcon: { 
    width: 32, 
    height: 20, 
  },
  passwordIcon: { 
    width: 19, 
    height: 28, 
  },
  inputField: { flex: 1, fontSize: 15, color: '#000', fontWeight: '500' },
  loginBtn: { 
    backgroundColor: '#000', 
    width: '100%', 
    height: 58, 
    borderRadius: 15, 
    justifyContent: 'center', 
    alignItems: 'center', 
    marginTop: 5, 
    marginBottom: 35 
  },
  loginBtnText: { color: '#FFF', fontSize: 17, fontWeight: '800' },
  registerLink: { marginTop: 10, marginBottom: 25 },
  registerLinkText: { fontSize: 14, color: '#1A1A1A', fontWeight: '500' },
  registerBold: { fontWeight: '800' },
  roleList: { width: '100%' }
});