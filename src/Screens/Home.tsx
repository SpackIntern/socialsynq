
import { Image, StatusBar, StyleSheet, Text, useColorScheme, View,ScrollView, Platform } from 'react-native';

import { Appcolor } from '../Theme/Colors';
import SvgBell from '../assets/svg/SvgBell';
import SvgUser from '../assets/svg/SvgUser';
import Dropdown from '../components/Dropdown'
import StatusCard from '../components/StatusCard';
import SuccessTrackChart from '../components/SucessTrackChart';
// import {logo} from '../utils/Images'


function Home() {
  const isDarkMode = useColorScheme() === "dark";
  const themeColors = isDarkMode ? Appcolor.dark: Appcolor.light;
 
const logoLight = require('../assets/Images/logo.png');
const logoDark = require('../assets/Images/logow.png');

  return (
   <ScrollView
  style={[styles.container, { backgroundColor: themeColors.background }]}
  contentContainerStyle={{ paddingBottom: 20 }}
>

   <View style={styles.container}>
  <View style={styles.mainContainer}>
    {/* Logo */}
    <View>
     
      <Image
  source={isDarkMode ? logoDark : logoLight}
  style={styles.image}
  resizeMode="contain"
/>
    </View>

  
    <View>
      <Text style={[styles.MainUser, { color: themeColors.color }]}>
  Hi All
</Text>

    </View>

   
    <View style={styles.iconRow}>
      <View style={styles.userIcon}>
        <SvgBell />
        <View style={styles.insetShadow} />
      </View>

      <View style={styles.userIcon}>
       <SvgUser/>
        <View style={styles.insetShadow} />
      </View>
    </View>
  </View>
  <Dropdown />
  <View>
    <View style={{padding:20}}><Text style={{ fontSize: 18, fontWeight: 'bold', color: themeColors.color }}>
  Queued
</Text>
</View>
    <View style={{padding:20}}>
       <StatusCard count="07" label="for approval" />
    </View>
  </View>
   <View style={{padding:20}}>
   <SuccessTrackChart/>
  
   </View>
</View>
</ScrollView>

  
  );
}



const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  mainContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between", 
    paddingHorizontal: 10,
  marginTop: Platform.OS === 'ios' ? 60 : 0
,
  },
  image: {
    width: 30,
    height: 30,
    marginLeft:10
  },
  MainUser: {
    fontSize: 20,
    fontWeight: "bold",
    marginLeft: 10,
  },
  iconRow: {
    flexDirection: "row",
    justifyContent: "flex-end",
    alignItems: "center",
    gap: 10, 
  },
userIcon: {
  alignItems: "center",
  justifyContent: "center",
  backgroundColor: "#f3eded",   
  borderRadius: 30,
  width: 30, 
  height: 30,

 
  shadowColor: "#000",
  shadowOffset: { width: 4, height: 4 },
  shadowOpacity: 0.25,
  shadowRadius: 5,
  elevation: 6,
},

insetShadow: {
  position: "absolute",
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,  
  borderRadius: 30,

 
  shadowColor: "#fff",
  shadowOffset: { width: -3, height: -3 },
  shadowOpacity: 0.9,
  shadowRadius: 4,
},


});


export default Home;