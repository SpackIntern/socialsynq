
import React, { useState } from 'react';
import {
  Text,
  View,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  Image,
  useColorScheme,
} from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import ArrowIcon from 'react-native-vector-icons/Feather';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Appcolor } from '../Theme/Colors';

type Plan = {
  id: number;
  brand: string;
  title: string;
  time: string;
  image: any;
};

type RootStackParamList = {
  PlanViewer: { plans: Plan[] };
};

type PlanViewerRouteProp = RouteProp<RootStackParamList, 'PlanViewer'>;

const PlanViewer: React.FC = () => {
  const route = useRoute<PlanViewerRouteProp>();
  const { plans } = route.params;
  const navigation = useNavigation();
   const isDarkMode = useColorScheme() === "dark";
        const themeColors = isDarkMode ? Appcolor.dark: Appcolor.light;

  return (
      <SafeAreaView style={[{ flex: 1, backgroundColor: themeColors.background }]}>
    
      <View style={styles.buttonRow}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backButton}
        >
          <ArrowIcon name="arrow-left" size={20} color={themeColors.color} />
        </TouchableOpacity>

        <View style={[styles.shadowContainer,{backgroundColor:themeColors.segmentColor}]}>
          <View style={styles.segmentedButton}>
            <TouchableOpacity style={[styles.segmentPart, styles.leftSegment]}>
              <Text style={styles.segmentText1}>Planner</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.segmentPart, styles.rightSegment]}>
              <Text style={[styles.segmentText2,{color:themeColors.color}]}>Requests</Text>
              <View style={styles.dot2}></View>
            </TouchableOpacity>
          </View>
        </View>
      </View>


      <FlatList
        data={plans}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={{ paddingHorizontal: 10, paddingBottom: 20 }}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={[styles.card,{shadowColor:themeColors.shadowColor}]}
            onPress={() => navigation.navigate('Card' , { post: item } )}
          >
           
            <View style={styles.topRow}>
              <Text style={[styles.time,{color:themeColors.color}]}>{item.time}</Text>
              <Text style={[styles.brand,{color:themeColors.color}]}>{item.brand}</Text>
            </View>

            <View style={styles.contentRow}>
              <Image source={item.image} style={styles.thumbnail} />
              <Text style={[styles.title,{color:themeColors.color}]}>{item.title}</Text>
            </View>
          </TouchableOpacity>
        )}
      />
    </SafeAreaView>
  );
};

export default PlanViewer;

const styles = StyleSheet.create({
  buttonRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: -3,
    marginBottom: 20,
    marginLeft: 10,
  },
  backButton: {
    flexDirection: 'row',
    marginRight: 10,
  },
   shadowContainer: {
    borderRadius: 10,
    padding: 5,
    shadowColor: '#f0dfe0ff',
    shadowOffset: { width: 10, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 15,
    backgroundColor: '#1C2128', 
     
},
  segmentedButton: {
    flexDirection: 'row',
    overflow: 'hidden',
    borderRadius: 8,
  },
  segmentPart: {
   
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  leftSegment: {
    backgroundColor: '#6A0DAD',
    width: '47%',
    borderRadius: 8,
    height:47
   
  },
  rightSegment: {
    
    width: '40%',
    borderTopRightRadius: 8,
    borderBottomRightRadius: 8,
  },
  segmentText1: {
    color: '#fff',
    fontWeight: 'bold',
    textAlign: 'center',
  },
  segmentText2: {
    fontWeight: 'bold',
    textAlign: 'center',
     color: '#fff',
  },
  dot2: {
    height: 10,
    width: 10,
    borderRadius: 5,
    backgroundColor: 'red',
    marginBottom: 25,
    marginRight: -70,
  },

 
card: {

  borderRadius: 5,
  padding: 8,
  
  margin:8,
  shadowOffset: { width: 0, height: 1 },
  shadowOpacity: 0.2,
  shadowRadius: 1,
  elevation: 2,
},

  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  time: {
    fontSize: 11,
    color: '#999',
  },
  brand: {
    fontSize: 10,
    color: '#D1D5DB',
    fontWeight: '500',
    marginLeft: 38,
  },
  contentRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  thumbnail: {
    width: 58,
    height: 47,
    borderRadius: 6,
    backgroundColor: '#ccc',
    marginRight: 10,
  },
  title: {
    fontSize: 16,
    fontWeight: '500',
    color: '#000',
    flexShrink: 1,
  },
});

