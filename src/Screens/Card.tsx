import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, ScrollView, useColorScheme } from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import Feather from 'react-native-vector-icons/Feather';
import { Appcolor } from '../Theme/Colors';
import { SafeAreaView } from 'react-native-safe-area-context';



type RootStackParamList = {
    Card: { post: { id: string; brand: string; title: string; time: string; image?: any } };
};

function Card() {
    const navigation = useNavigation();
    const route = useRoute<RouteProp<RootStackParamList, 'Card'>>();
    const { post } = route.params;
     const isDarkMode = useColorScheme() === "dark";
      const themeColors = isDarkMode ? Appcolor.dark: Appcolor.light;

    return (
        <SafeAreaView style={[styles.container, { backgroundColor: themeColors.background }]}>
           
            <View style={styles.buttonRow}>
          
                <TouchableOpacity
                    onPress={() => navigation.goBack()}
                    style={styles.backButton}
                >
                    <Feather name="arrow-left" size={20} color="#000" />
                </TouchableOpacity>

             
                <View style={[styles.shadowContainer,{backgroundColor:themeColors.segmentColor},{backgroundColor:themeColors.segmentColor},{borderColor:themeColors.segmentColor}]}>
                    <View style={styles.segmentedButton}>
                        <TouchableOpacity style={[styles.segmentPart, styles.leftSegment]}>
                            <Text style={styles.segmentText1}>Post</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={[styles.segmentPart, styles.rightSegment]}>
                           
                            <Text style={[styles.segmentText2,{color:themeColors.color}]}>Loop</Text>
                             <View style={styles.dot}></View>
                        </TouchableOpacity>
                    </View>
                </View>
            </View>

           
           <View style={[styles.card, { backgroundColor: themeColors.background },{shadowColor:themeColors.shadowColor}]}>

                <View style={styles.topRow}>
                    
                    <Text style={[styles.brand,]}>{post.title}</Text>
                </View>
                <View style={styles.contentRow}>
                    <Image source={post.image} style={styles.thumbnail} />
                    
                    <Text style={[styles.desc,{color:themeColors.color}]}>Description:</Text>
                    <Text style={[styles.descText,{color:themeColors.color}]}>Gastronomy is the study of the relationship between food and culture,
                         the art of preparing and serving rich or delicate and appetizing food, the cooking styles of
                          particular regions, and the science of good eating. It plays an important role in daily life, 
                          influencing health, social interactions, and cultural identity.</Text>
                           <Text style={[styles.desc,{color:themeColors.color}]}>Location:</Text>
                           <Text style={[styles.loc,{color:themeColors.color}]} >Kompally, Hyderabad</Text>
                            <Text style={[styles.desc,{color:themeColors.color}]}>TimeLine:</Text>
                              <Text style={[styles.loc,{color:themeColors.color}]} >09-09-2025, 12:30 PM</Text>
                </View>
              <View style={styles.iconRow}>
  {/* Heart Icon */}
  <TouchableOpacity onPress={() => console.log('Heart clicked')}>
    <Image
      source={
        isDarkMode
          ? require('../assets/Images/Heartw.png')
          : require('../assets/Images/heart.png')
      }
      style={styles.icon}
    />
  </TouchableOpacity>

  {/* Loop Icon */}
  <TouchableOpacity onPress={() => console.log('Loop clicked')}>
    <Image
      source={
        isDarkMode
          ? require('../assets/Images/loopw.png')
          : require('../assets/Images/loop.png')
      }
      style={styles.icon}
    />
  </TouchableOpacity>

  {/* Thumbs Down Icon */}
  <TouchableOpacity onPress={() => console.log('Thumbs Down clicked')}>
    <Image
      source={
        isDarkMode
          ? require('../assets/Images/thumbsDownw.png')
          : require('../assets/Images/thumbsDown.png')
      }
      style={styles.icon}
    />
  </TouchableOpacity>
</View>


            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 16,
        backgroundColor: '#FAFAF5',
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
    buttonRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: -10,
        marginBottom: 20,
    },
    backButton: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 8,
        paddingHorizontal: 12,
       
        borderRadius: 8,
        marginRight: 8,
    },
    segmentedButton: {
        flexDirection: 'row',
        overflow: 'hidden',
        borderRadius: 8,
      
    },
    segmentPart: {
        paddingVertical: -1,
        paddingHorizontal: 16,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
    },
    leftSegment: {
        backgroundColor: '#6A0DAD',
        width: "50%",
        borderTopLeftRadius: 8,
        borderBottomLeftRadius: 8,
        height:47
    },
    rightSegment: {
       
        width: "30%",
        borderTopRightRadius: 8,
        borderBottomRightRadius: 8,
    },
    segmentText1: {
        color: '#fff',
        fontWeight: 'bold',
        textAlign: 'center'
    },
    segmentText2: {
       
        fontWeight: 'bold',
        textAlign: 'center',
    },
    dot: {
        height: 10,
        width: 10,
        borderRadius: 5,
        backgroundColor: 'red',
        marginBottom: 25,
        marginRight:-70
    },
    card: {
        backgroundColor: '#fff',
        borderRadius: 10,
        padding: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 4,
        elevation: 3,
    },
    topRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 12,
    },
    contentRow: {
        flexDirection: 'column',
        alignItems: 'center',
    },
    thumbnail: {
        width: '100%',
        height: 200,
        borderRadius: 12,
        marginBottom: 12,
    },
    title: {
        fontSize: 18,
        fontWeight: '600',
        textAlign: 'center',
    },
    time: {
        fontSize: 14,
        color: '#888',
    },
  brand: {
  fontSize: 20,
  fontWeight: '700',
  textAlign: 'center', 
     color: '#565D6D',
},

    descText:{
        fontSize:16,
         color: '#565D6D',
    },
  desc: {
  marginTop: 8,
  fontSize: 16,
  fontWeight: '500', 
  color: '#333',
  textAlign: 'left', 
  lineHeight: 22,
  marginLeft:-260
},
loc:{
    marginLeft:-190
},
iconRow: {
  flexDirection: 'row',
  justifyContent: 'space-around', // evenly spaced
  alignItems: 'center',
  marginTop: 20,
},

  icon: {
    width: 37,
    height: 37,
    borderRadius: 8,
  },

});

export default Card;
