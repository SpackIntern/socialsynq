// import React, { useState } from 'react';
// import { Text, View, StyleSheet, TouchableOpacity, FlatList,Image } from 'react-native';
// import { Picker } from '@react-native-picker/picker';
// import { useNavigation} from '@react-navigation/native';
// import { useRoute, RouteProp } from '@react-navigation/native';
// import ArrowIcon from 'react-native-vector-icons/Feather';
// import MaterialIcons from '@react-native-vector-icons/material-icons';

// type Plan = {
//   id: number;
//   name: string;
//   image: any; 
//   time:string;
//   brand:string
// };

// type RootStackParamList = {
//   PlanViewer: { plans: Plan[] };
// };

// type PlanViewerRouteProp = RouteProp<RootStackParamList, 'PlanViewer'>;

// const PlanViewer: React.FC = () => {
//   const route = useRoute<PlanViewerRouteProp>();
//   const { plans } = route.params;
//      const navigation = useNavigation();
//     const [selectedMonth, setSelectedMonth] = useState('All');
//     const totalDays = 35;
//     const days = Array.from({ length: totalDays }, (_, i) => (i % 31) + 1);
//     const weekdays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];



//     return (
//         <View style={{ flex: 1, backgroundColor: '#FAFAF5' }}>

//             <View style={styles.buttonRow}>
//                 <TouchableOpacity
//                           onPress={() => navigation.goBack()}
//                           style={styles.backButton}
//                         >
//                           <ArrowIcon name="arrow-left" size={20} color="#000" />
                        
//                         </TouchableOpacity>
//                 <View style={styles.shadowContainer}>
//                     <View style={styles.segmentedButton}>
//                         <TouchableOpacity style={[styles.segmentPart, styles.leftSegment]}>
//                             <Text style={styles.segmentText1}>Planner</Text>
//                         </TouchableOpacity>
//                         <TouchableOpacity style={[styles.segmentPart, styles.rightSegment]}>
//                             <Text style={styles.segmentText2}>Requests</Text>
//                             <View style={styles.dot2}></View>
//                         </TouchableOpacity>
//                     </View>
//                 </View>
//             </View>
//               <FlatList
//         data={plans}
//         keyExtractor={(item) => item.id.toString()}
           
//         contentContainerStyle={{ paddingHorizontal: 16 }}
//         renderItem={renderItem=> (
//         //   <View style={styles.planItem}>
//         //      <View style={styles.topRow}>
//         //           <Text style={styles.time}>{item.id}</Text>
//         //           <Text style={styles.brand}>{item.name}</Text>
//         //            <Image source={item.image} style={styles.thumbnail} />
             
                 
               
//         //         </View>
                
//         //   </View>
//         <TouchableOpacity style={styles.card}
          
//         >
//  <View style={styles.topRow}>
//               <Text style={styles.time}>{item.time}</Text>
//               <Text style={styles.brand}>{item.brand}</Text>
//             </View>
//             <View style={styles.contentRow}>
//               <Image source={item.image} style={styles.thumbnail} />
//               <Text style={styles.brand}>{item.brand}</Text>
//             </View>
//             </TouchableOpacity>
        
//         )}
//       />


           

//         </View>
//     );
// }

// const styles = StyleSheet.create({
//     buttonRow: {
//         flexDirection: 'row',
//         alignItems: 'center',
//         marginTop: 50,
//         marginBottom: 20,
//         marginLeft: 10,
//     },
//     shadowContainer: {
//         backgroundColor: '#e0c7f2ff',
//         borderRadius: 10,
//         shadowColor: '#c5b8cdff',
//         shadowOffset: { width: 20, height: 8 },
//         shadowOpacity: 0.3,
//         shadowRadius: 15,
//         elevation: 15,
//         padding: 5,
//     },
//     segmentedButton: {
//         flexDirection: 'row',
//         overflow: 'hidden',
//         borderRadius: 8,
//     },
//     segmentPart: {
//         paddingVertical: 3,
//         paddingHorizontal: 16,
//         flexDirection: 'row',
//         alignItems: 'center',
//         justifyContent: 'center',
//     },
//     leftSegment: {
//         backgroundColor: '#6A0DAD',
//         width: '40%',
//         borderTopLeftRadius: 8,
//         borderBottomLeftRadius: 8,
//     },
//     rightSegment: {
//         backgroundColor: '#c9bcd533',
//         width: '50%',
//         borderTopRightRadius: 8,
//         borderBottomRightRadius: 8,
//     },
//     segmentText1: {
//         color: '#fff',
//         fontWeight: 'bold',
//         textAlign: 'center',
//     },
//     segmentText2: {
//         fontWeight: 'bold',
//         textAlign: 'center',
//     },
//     dot2: {
//         height: 10,
//         width: 10,
//         borderRadius: 5,
//         backgroundColor: 'red',
//         marginBottom: 25,
//         marginRight: -70,
//     },
//     weekdaysRow: {
//         flexDirection: 'row',
//         justifyContent: 'space-around',
//         marginHorizontal: 20,
//         marginBottom: 5,
//         marginLeft: 5
//     },

//     weekdayText: {
//         width: 48,
//         textAlign: 'center',
//         fontSize: 14,
//         color: '#111010ff',
//     },


//     headerRow: {
//         flexDirection: 'row',
//         justifyContent: 'space-between',
//         alignItems: 'center',
//         marginHorizontal: 20,
//         marginBottom: 10,
//     },
//     monthTitle: {
//         fontSize: 22,
//         fontWeight: 'bold',
//         color: '#333',
//     },
//     pickerContainer: {
//         borderWidth: 1,
//         borderColor: '#ccc',
//         borderRadius: 8,
//         overflow: 'hidden',
//         justifyContent: 'center',
//         alignItems: 'center',
//         // width & height fixed inline for 63x40
//     },

//     picker: {
//         color: '#333',
//         textAlign: 'center',
//         textAlignVertical: 'center',
//         fontSize: 14,
//     },



//     calendarContainer: {
//         backgroundColor: '#fff',
//         marginHorizontal: 20,
//         borderRadius: 12,
//         padding: 10,
//         shadowColor: '#000',
//         shadowOffset: { width: 0, height: 3 },
//         shadowOpacity: 0.1,
//         shadowRadius: 5,
//         elevation: 3,
//     },
//     dayBox: {
//         flex: 1,
//         height: 60,
//         margin: 4,
//         borderWidth: 0.03,

//         borderRadius: 4,
//         justifyContent: 'center',
//         alignItems: 'center',
//         backgroundColor: '#F3F4F633',


//         shadowColor: '#f9f4faff',
//         shadowOffset: { width: 0, height: 4 },
//         shadowOpacity: 0.25,
//         shadowRadius: 6,

//         elevation: 6,
//     },



//     dayText: {
//         fontSize: 16,
//         color: '#333',
//     },
//     dotLineContainer: {
//         marginVertical: 20,
//         alignItems: 'center',
//         position: 'relative',
//     },

//     line: {
//         height: 2,
//         backgroundColor: '#ccc',
//         width: '100%',
//         position: 'absolute',
//         top: 10, 
//     },

    
//     dotsRow: {
//         flexDirection: 'row',
//         justifyContent: 'space-around',
//         alignItems: 'center',
//         marginTop: 20,
//         width: '100%',
//     },

//     dotItem: {
//         flexDirection: 'column',
//         alignItems: 'center',
//     },

//     dot1: {
//         width: 10,
//         height: 10,
//         borderRadius: 10,

//         marginBottom: 5,
//     },
//      backButton: {
//     flexDirection: 'row',
    
    
//   },

   
//  planItem: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     backgroundColor: '#fff',
//     marginBottom: 12,
//     padding: 12,
//     borderRadius: 10,
//     elevation: 3,
//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: 2 },
//     shadowOpacity: 0.1,
//     shadowRadius: 3,
//   },
//   planImage: {
//     width: 50,
//     height: 50,
//     marginRight: 12,
//     resizeMode: 'contain',
//   },
//   planName: {
//     fontSize: 16,
//     fontWeight: '500',
//   },
//   card: {
//   backgroundColor: '#FAFAF5',
//   borderRadius: 10,
//   padding: 5,
//   marginBottom: 12,
//   margin:10,
//   shadowColor: '#6c6060',
//   shadowOffset: { width: 0, height: 2 },
//   shadowOpacity: 0.2,
//   shadowRadius: 2,
//   elevation: 2,
// },



// topRow: {
//   flexDirection: 'row',
//   alignItems: 'center',
//   marginBottom: 6,
// },

// time: {
//   fontSize: 11,
//   color: '#999',
// },

// brand: {
//   fontSize: 16,
//   color: '#667085',
//   fontWeight: '500',
//   marginLeft: 18, 
// },

// contentRow: {
//   flexDirection: 'row',
//   alignItems: 'center',
// },

// thumbnail: {
//   width: 58,
//   height: 47,
//   borderRadius: 6,
//   backgroundColor: '#ccc',
//   marginRight: 10,
// },







// });

// export default PlanViewer;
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
    backgroundColor: '#1C2128', // or themeColors.segmentColor
      // ← Your border color
},
  segmentedButton: {
    flexDirection: 'row',
    overflow: 'hidden',
    borderRadius: 8,
  },
  segmentPart: {
    // paddingVertical: 3,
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

  /* === Card Styles === */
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

