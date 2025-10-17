import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  FlatList,
  StyleSheet,
  ListRenderItem,
  useColorScheme,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import ArrowIcon from 'react-native-vector-icons/Feather';
import { Appcolor } from '../Theme/Colors';

// Type definition for a post
interface PostItem {
  id: string;
  brand: string;
  title: string;
  time: string;
  image?: any; // optional image
}

// Sample posts
const posts: PostItem[] = [
  { id: '1', brand: 'Vedha', title: 'Gastronomy Marketing', time: '1 day ago', image: require('../assets/Images/gastro.png')},
  { id: '2', brand: 'Innovative Solutions', title: 'Tech Startup Launch', time: '17 hrs ago',image: require('../assets/Images/Rocket.png')},
  { id: '3', brand: 'Chic Boutiques', title: 'Fashion E-commerce', time: '2 days ago' ,image: require('../assets/Images/Fashion.png')},
  { id: '4', brand: 'Wellness Clinic', title: 'Healthcare Outreach', time: '17 hrs ago',image: require('../assets/Images/HealthCare.png') },
  { id: '5', brand: 'Smart Gadgets', title: 'Gadget Sale Promo', time: '17 hrs ago',image: require('../assets/Images/Gadget.png') },
   { id: '6', brand: 'Vedha Cosmetics', title: 'SkinCare Routine Tips', time: '17 hrs ago',image: require('../assets/Images/SkinCare.png') },
    { id: '7', brand: 'Shree Rama Seeds', title: 'Organic Farming WorkShop', time: '17 hrs ago',image: require('../assets/Images/Farming.png') },
];

const Post: React.FC = () => {
  const navigation = useNavigation();
  const isDarkMode = useColorScheme() === "dark";
  const themeColors = isDarkMode ? Appcolor.dark: Appcolor.light;

// const renderItem: ListRenderItem<PostItem> = ({ item }) => (
//   <TouchableOpacity
//     style={styles.card}
//     onPress={() => navigation.navigate("Card")}
//   >
 
//     <View style={styles.topRow}>
//       <Text style={styles.time}>{item.time}</Text>
//       <Text style={styles.brand}> {item.brand}</Text>
//     </View>

   
//     <View style={styles.contentRow}>
//       <Image source={item.image} style={styles.thumbnail} />
//       <Text style={styles.title}>{item.title}</Text>
//     </View>
//   </TouchableOpacity>
// );

const renderItem: ListRenderItem<PostItem> = ({ item }) => (
  <TouchableOpacity
    style={[styles.card,{shadowColor:themeColors.shadowColor}]}
    onPress={() => navigation.navigate("Card", { post: item })}
  >
    <View style={styles.topRow}>
     <Text style={[styles.time, { color: themeColors.color }]}>{item.time}</Text>

      <Text style={[styles.brand, { color: themeColors.color }]}>{item.brand}</Text>
    </View>
    <View style={styles.contentRow}>
      <Image source={item.image} style={styles.thumbnail} />
      <Text style={[styles.title, { color: themeColors.color }]}>{item.title}</Text>
    </View>
  </TouchableOpacity>
);




  return (
     <SafeAreaView style={[styles.container, { backgroundColor: themeColors.background }]}>
      {/* Header */}
      <View style={[styles.headerContainer]}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backButton}
        >
          <ArrowIcon name="arrow-left" size={20} color={themeColors.color}  />
          <Text style={[styles.headerTitle,{ color: themeColors.color }]}>Queued Posts</Text>
        </TouchableOpacity>
      </View>

      {/* Post List */}
     <FlatList
  data={posts}
  keyExtractor={(item) => item.id}
  renderItem={renderItem}
  style={{ backgroundColor: themeColors.background }}
  contentContainerStyle={styles.list}
/>

    </SafeAreaView>
  );
};

export default Post;

const styles = StyleSheet.create({
 container: {
  flex: 1,
 
},

  headerContainer: {
    marginBottom:20,
    marginLeft: 25,
    flexDirection: 'row',
    alignItems: 'center',
  },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: '#000',
    marginLeft: 10,
  },
  list: {
   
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


//   flexDirection: 'row',
//   justifyContent: 'space-between', // time left, brand right
//   alignItems: 'center',
//   marginBottom: 6,
// },

// time: {
//   fontSize: 11,
//   color: '#999',
// },

// brand: {
//   fontSize: 14,
//   color: '#667085',
//   fontWeight: '500',
//   flexShrink: 1, // ensures it doesn't overflow
//   textAlign: 'right',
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

// title: {
//   fontSize: 16,
//   fontWeight: '500',
//   color: '#000',
//   flexShrink: 1, // wraps long text
// },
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
  fontSize: 16,
  color: '#667085',
  fontWeight: '500',
  marginLeft: 18, 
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
