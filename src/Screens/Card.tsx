import React, { useRef, useState } from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, ScrollView, useColorScheme, Animated, Easing, Modal, TextInput } from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import Feather from 'react-native-vector-icons/Feather';
import { Appcolor } from '../Theme/Colors';
import { SafeAreaView } from 'react-native-safe-area-context';
import Feedback from '../components/FeedBack';



type RootStackParamList = {
    Card: { post: { id: string; brand: string; title: string; time: string; image?: any } };
};

function Card() {
    const navigation = useNavigation();
    const route = useRoute<RouteProp<RootStackParamList, 'Card'>>();
    const { post } = route.params;
     const isDarkMode = useColorScheme() === "dark";
      const themeColors = isDarkMode ? Appcolor.dark: Appcolor.light;
      const [rotated, setRotated] = useState(false);
  const rotation = useRef(new Animated.Value(0)).current;
    const [liked, setLiked] = useState(false);
    const [modalVisible, setModalVisible] = useState(false);
    const [selectedOption, setSelectedOption] = useState<string | null>(null);
const [optionDesigns, setOptionDesigns] = useState(false);
const [optionContents, setOptionContents] = useState(false);
 const scaleAnim = useRef(new Animated.Value(1)).current; 
  const handlePress = () => {
    
    Animated.sequence([
      Animated.timing(scaleAnim, {
        toValue: 1.3,       
        duration: 100,
        useNativeDriver: true,
        easing: Easing.ease,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,        
        duration: 100,
        useNativeDriver: true,
        easing: Easing.ease,
      }),
    ]).start();

    setLiked(!liked);
  };
  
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
                           <Text style={[styles.loclabel,{color:themeColors.color}]}>Location:</Text>
                           <Text style={[styles.loc,{color:themeColors.color}]} >Kompally, Hyderabad</Text>
                            <Text style={[styles.loclabel,{color:themeColors.color}]}>TimeLine:</Text>
                              <Text style={[styles.loc,{color:themeColors.color}]} >09-09-2025, 12:30 PM</Text>
                </View>
                <View
  style={{
    height: 1,               
    backgroundColor: '#ccc', 
    width: '96%',            
    alignSelf: 'center',     
    marginVertical: 30,    
    marginTop:60 
  }}
/>

              <View style={styles.iconRow}>
 
 <TouchableOpacity onPress={handlePress}>
      <Animated.Image
        source={
          liked
            ? require('../assets/Images/heart56.png')
            : isDarkMode
            ? require('../assets/Images/Heartw.png')
            : require('../assets/Images/heart.png')
        }
        style={{
          width: 37,
          height: 37,
          transform: [{ scale: scaleAnim }], 
        }}
      />
    </TouchableOpacity>



  <TouchableOpacity onPress={() => setModalVisible(true)}>
  <Image
    source={
      isDarkMode
        ? require('../assets/Images/loopw.png')
        : require('../assets/Images/loop.png')
    }
    style={styles.icon}
  />
</TouchableOpacity>

<Modal visible={modalVisible} transparent animationType="slide">
  <View style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.3)', justifyContent: 'center', alignItems: 'center' }}>
   
    <View style={{
      width: '90%',
      backgroundColor: '#fff',
      borderRadius: 12,
      padding: 20,
      position: 'relative', 
    }}>
     
      <TouchableOpacity
        onPress={() => setModalVisible(false)}
        style={{
          position: 'absolute',
          top: 10,
          right: 10,
          padding: 5,
          zIndex: 999,
        }}
      >
        <Feather name="x" size={24} color="red" />
      </TouchableOpacity>

      {/* Focus Title */}
      <Text
        style={{
          fontSize: 16,
          fontWeight: '600',
          textAlign: 'left', // align left instead of center
          marginBottom: 8,
        }}
      >
        Focus
      </Text>

      {/* Checkbox Row */}
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-around',
          marginBottom: 20,
        }}
      >
        <TouchableOpacity
          style={styles.checkboxContainer}
          onPress={() => setOptionDesigns(!optionDesigns)}
        >
          <View style={[styles.checkbox, optionDesigns && styles.checkedBox]} />
          <Text style={styles.checkboxText}>Designs</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.checkboxContainer}
          onPress={() => setOptionContents(!optionContents)}
        >
          <View style={[styles.checkbox, optionContents && styles.checkedBox]} />
          <Text style={styles.checkboxText}>Contents</Text>
        </TouchableOpacity>
      </View>

      {/* Description Box Title */}
      <Text
        style={{
          fontSize: 16,
          fontWeight: '600',
          textAlign: 'left', // align left
          marginBottom: 8,
        }}
      >
        Description Box
      </Text>

      <TextInput
        placeholder="Type your suggestion..."
        multiline
        style={{
          borderWidth: 1,
          borderColor: '#ccc',
          borderRadius: 8,
          paddingHorizontal: 10,
          paddingVertical: 10,
          marginBottom: 16,
          height: 100,
          textAlignVertical: 'top',
        }}
      />

      <TouchableOpacity
        onPress={() => setModalVisible(false)}
        style={{
          backgroundColor: '#963bd7ff',
          paddingVertical: 12,
          borderRadius: 8,
          alignItems: 'center',
          alignSelf: 'center', // center button horizontally
          width: '60%', // better than fixed margins
        }}
      >
        <Text style={{ color: '#fff', fontWeight: 'bold' }}>Submit</Text>
      </TouchableOpacity>

    </View>
  </View>
</Modal>





  <TouchableOpacity onPress={() => setModalVisible(true)}>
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
        padding: 10,
        backgroundColor: '#FAFAF5',
        width:390,
       
       
    },
     shadowContainer: {
    borderRadius: 10,
    padding: 5,
    shadowColor: '#f0dfe0ff',
    shadowOffset: { width: 10, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 15,
 
    
   
},
    buttonRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: -10,
        marginBottom: 20,
        width:330,
        height:48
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
        width:247,
        height:48
    },
    leftSegment: {
        backgroundColor: '#6A0DAD',
        width: "50%",
        borderRadius: 8,
       
        height:47
    },
    rightSegment: {
       
        width: "30%",
        borderRadius:10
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
        padding: 14,
       
        height:704,
        width:390,
        marginTop:-10,
       marginRight:0
    },
    topRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    marginTop:-10,
    marginLeft:20,
        height:32
    },
    contentRow: {
        flexDirection: 'column',
        alignItems: 'center',
        marginTop:13
    },
    thumbnail: {
        width: '100%',
        height: 200,
        borderRadius: 12,
        // marginBottom: 12,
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
  fontSize: 24,
  fontWeight: '700',
  textAlign: 'center', 
     color: ' #171A1F'
},

    descText:{
        fontSize:16,
         color: '#171A1F',
          lineHeight: 28,
    },
  desc: {
  marginTop: 8,
  fontSize: 16,
  fontWeight: '500', 
  color: '#171A1F',
  textAlign: 'left', 
  lineHeight: 20,
  marginLeft:-270,
  
},

loclabel:{
    marginLeft:-290,
    marginTop: 8,
  fontSize: 16,
  fontWeight: '500', 
  color: '#171A1F',
  textAlign: 'left', 
  lineHeight: 20,
 
  
},
loc:{
    marginLeft:-220
},
iconRow: {
  flexDirection: 'row',
  justifyContent: 'space-around', 
  alignItems: 'center',
height:59,
marginTop:-10
},

  icon: {
    width: 37,
    height: 37,
    borderRadius: 8,
  },
  radioContainer: {
  flexDirection: 'row',
  alignItems: 'center',
},
radioCircle: {
  height: 15,
  width: 15,
  borderRadius: 10,
  borderWidth: 2,
  borderColor: '#8123c4ff',
  alignItems: 'center',
  justifyContent: 'center',
  marginRight: 6,
},
selectedRb: {
  backgroundColor: '#982fe3ff',
},
radioText: {
  fontSize: 14,
  color: '#000',
},
checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  checkbox: {
    width: 15,
    height: 15,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 4,
    marginRight: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkedBox: {
    backgroundColor: '#963bd7ff',
    borderColor: '#963bd7ff',
  },
  checkmark: {
    color: '#fff',
    fontWeight: 'bold',
  },
  checkboxText: {
    fontSize: 16,
  },

});

export default Card;
