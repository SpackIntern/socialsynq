
import React, { useEffect, useState } from 'react';
import { Text, View, StyleSheet, TouchableOpacity, FlatList, Modal, useColorScheme, Platform } from 'react-native';
import { NavigationProp, useNavigation } from '@react-navigation/native';
import MaterialIcons from '@react-native-vector-icons/material-icons';
import SvgDropdown from '../assets/svg/SvgDropdown'; // Arrow icon
import { SafeAreaView } from 'react-native-safe-area-context';
import { Appcolor } from '../Theme/Colors';

// Plain Dropdown component
type DropdownProps = {
  options: string[];
  selected: string;
  onSelect: (value: string) => void;
  style?: object | object[]; // optional style prop
};


const Dropdown: React.FC<DropdownProps> = ({ options, selected, onSelect,style }) => {
    const [visible, setVisible] = useState(false);
  const isDarkMode = useColorScheme() === "dark";
  const themeColors = isDarkMode ? Appcolor.dark: Appcolor.light;
    return (
        <View>
            <TouchableOpacity
  onPress={() => setVisible(!visible)}
  style={[styles.dropdownButton, { backgroundColor:themeColors.DropdownBox}]}
>
  <Text style={[styles.label, { color: themeColors.color }]}>{selected}</Text>
  <SvgDropdown
    width={16}
    height={16}
    color={themeColors.color} 
  />
</TouchableOpacity>


            <Modal visible={visible} transparent animationType="fade">
                <TouchableOpacity
                    style={styles.overlay}
                    onPress={() => setVisible(false)}
                    activeOpacity={1}
                >
                    <View style={styles.dropdownList}>
                        <FlatList
                            data={options}
                            keyExtractor={(item) => item}
                            renderItem={({ item }) => (
                                <TouchableOpacity
                                    style={styles.option}
                                    onPress={() => {
                                        onSelect(item);
                                        setVisible(false);
                                    }}
                                >
                                    <Text style={styles.optionText}>{item}</Text>
                                </TouchableOpacity>
                            )}
                        />
                    </View>
                </TouchableOpacity>
            </Modal>
        </View>
    );
};

// Planner screen
function Planner() {
    type RootStackParamList = {
        Planner: undefined;
        PlanViewer: { plans: PlanItem[] };
    };

    type PlanItem = {
        id: number;
        name: string;
        image: any;
        brand: string;
        time: string;
        title: string;
    };
  const monthIndices: { [key: string]: number } = {
  January: 0, February: 1, March: 2, April: 3, May: 4, June: 5,
  July: 6, August: 7, September: 8, October: 9, November: 10, December: 11,
};
const months = [
  'All',
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

 const getDaysInMonth = (month: string, year: number = new Date().getFullYear()) => {
  if (month === 'All') 
    return Array.from({ length: 31 }, (_, i) => ({ day: i + 1, disabled: false }));

  const monthIndex = monthIndices[month];

  const firstDay = new Date(year, monthIndex, 1).getDay(); // 0 = Sunday
  const totalDays = new Date(year, monthIndex + 1, 0).getDate();

  // Previous and next month info
  const prevMonthIndex = (monthIndex - 1 + 12) % 12;
  const nextMonthIndex = (monthIndex + 1) % 12;
  const prevMonthDays = new Date(year, monthIndex, 0).getDate();

  const daysArray: { day: number; disabled: boolean }[] = [];

  // Fill previous month's trailing days (disabled)
  for (let i = firstDay - 1; i >= 0; i--) {
    daysArray.push({ day: prevMonthDays - i, disabled: true });
  }

  // Current month days
  for (let i = 1; i <= totalDays; i++) {
    daysArray.push({ day: i, disabled: false });
  }

  // Fill next month's starting days (disabled)
  const remaining = 7 - (daysArray.length % 7);
  if (remaining < 7) {
    for (let i = 1; i <= remaining; i++) {
      daysArray.push({ day: i, disabled: true });
    }
  }

  return daysArray;
};

const hasEvents = null; 


const events: { [key: number]: { color: string }[] } = {
  3: [{ color: '#F39C12' }],
  7: [{ color: '#10ee44' }, { color: '#ef3417' }],
  15: [{ color: '#7C3AED' }],
};


    const navigation = useNavigation<NavigationProp<RootStackParamList>>();
    const isDarkMode = useColorScheme() === "dark";
      const themeColors = isDarkMode ? Appcolor.dark: Appcolor.light;
      

    const totalDays = 35;
  

const [selectedMonth, setSelectedMonth] = useState('All');
const [days, setDays] = useState(getDaysInMonth(selectedMonth));
const [selectedDate, setSelectedDate] = useState<number | null>(null); // ← Add t

useEffect(() => {
  setDays(getDaysInMonth(selectedMonth));
}, [selectedMonth]);
    const weekdays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

    

    const plans: PlanItem[] = [
        { id: 1, name: 'Plan A', image: require('../assets/Images/Farming.png'), time: "sun 12", brand: "gastro", title: "Acidic Food" },
        { id: 2, name: 'Plan B', image: require('../assets/Images/gastro.png'), time: "sun 12", brand: "Hair Treatment day", title: "Farming " },
        { id: 3, name: 'Plan C', image: require('../assets/Images/Gadget.png'), time: "sun 12", brand: "skincare", title: "skin care day" },
    ];

    return (
      <SafeAreaView style={[{ flex: 1, backgroundColor: themeColors.background }]}>


           
            <View style={styles.buttonRow}>
                <View style={[styles.shadowContainer,{backgroundColor:themeColors.segmentColor},]}>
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

           
            <View style={styles.headerRow}>
                <Text style={[styles.monthTitle,{color:themeColors.color}]}>{selectedMonth}</Text>
             <Dropdown
  options={months}
  selected={"All"}
  onSelect={setSelectedMonth}
  style={{ color: themeColors.color ,marginRight:50 }} 
/>


            </View>

            
            <View style={[styles.calendarContainer,{backgroundColor:themeColors.background}]}>
                <View style={styles.weekdaysRow}>
                    {weekdays.map((day) => (
                        <Text key={day} style={[styles.weekdayText, { color: themeColors.color }]}>
  {day}
</Text>

                    ))}
                </View>

<FlatList
  data={days}
  numColumns={7}
  keyExtractor={(_, index) => index.toString()}
  renderItem={({ item }) => {
    if (!item.day) return <View style={{ width: 43, height: 75, margin: 3 }} />;

    const isSelected = item.day === selectedDate;

    
    const boxColor = item.disabled
      ? isDarkMode
        ? '#2c2f33' 
        : '#D1D5DB' 
      : isDarkMode
      ? '#4B5563'
      : '#E5E7EB';

    const borderColor = isSelected ? '#b977dfff' : 'transparent';

    const textColor = item.disabled
      ? isDarkMode
        ? '#9CA3AF'
        : '#B0B0B0'
      : themeColors.color;

    const dayEvents = item.disabled ? null : events[item.day]; 

    return (
      <TouchableOpacity
        onPress={() => !item.disabled && setSelectedDate(item.day)}
        activeOpacity={item.disabled ? 1 : 0.7} 
        style={{
          width: 43,
          height: 75,
          margin: 3,
          borderRadius: 8,
          borderWidth: 1,
          borderColor: borderColor,
        }}
      >
        <View
          style={{
            flex: 1,
            borderRadius: 8,
            backgroundColor: boxColor,
            justifyContent: 'center',
            alignItems: 'center',
            paddingBottom: 4,
            marginRight:2,
            opacity: item.disabled ? 0.5 : 1, 
          }}
        >
          <Text
            style={{
              color: textColor,
              fontSize: 14,
              fontWeight: '500',
              marginTop: -35,
            }}
          >
            {item.day}
          </Text>

         
          {dayEvents && dayEvents.length > 0 && (
            <View
              style={{
                height: 3,
                width: '30%',
                borderRadius: 1.5,
                backgroundColor:
                  dayEvents.length === 1
                    ? dayEvents[0].color
                    : '#8B5CF6',
                marginTop: 2,
              }}
            />
          )}
        </View>
      </TouchableOpacity>
    );
  }}
/>              
                <View style={styles.dotLineContainer}>
                    <View style={styles.dotsRow}>
                        <View style={styles.dotItem}>
                            <View style={[styles.dot1, { backgroundColor: '#10ee44ff' }]} />
                            <Text style={[styles.dotLabel,{color:themeColors.color}]}>Approved</Text>
                        </View>
                        <View style={styles.dotItem}>
                            <View style={[styles.dot1, { backgroundColor: '#F39C12' }]} />
                            <Text style={[styles.dotLabel,{color:themeColors.color}]}>Review Requested</Text>
                        </View>
                        <View style={styles.dotItem}>
                            <View style={[styles.dot1, { backgroundColor: '#ef3417ff' }]} />
                            <Text style={[styles.dotLabel,{color:themeColors.color}]}>Rejected</Text>
                        </View>
                    </View>
                </View>

             
                <TouchableOpacity style={styles.lastContainer}
                    onPress={() => navigation.navigate('PlanViewer', { plans })}
                >
                  <MaterialIcons name="list" size={24} color={themeColors.color} />

                   <Text style={{ color: themeColors.color }}>View All</Text>

                </TouchableOpacity>
            </View>

        </SafeAreaView>
    );
}


const styles = StyleSheet.create({
    buttonRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 5,
        marginBottom: 20,
        marginLeft: 26,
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
    segmentedButton: { flexDirection: 'row', overflow: 'hidden', borderRadius: 8 ,marginLeft:3,borderColor:"white"},
    segmentPart: { paddingVertical: -1, paddingHorizontal: 16, flexDirection: 'row', alignItems: 'center',
         justifyContent: 'center' },
    leftSegment: { backgroundColor: '#6A0DAD', width: '47%', borderRadius: 8,height:47  },
    rightSegment: {  width: '47%', borderTopRightRadius: 8, borderBottomRightRadius: 8 },
    segmentText1: { color: '#fff', fontWeight: 'bold', textAlign: 'center' },
    segmentText2: { fontWeight: 'bold', textAlign: 'center' ,color: '#fff',},
    dot2: { height: 10, width: 10, borderRadius: 5, backgroundColor: 'red', marginBottom: 25, marginRight: -70 },

    headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginHorizontal: 20, marginBottom: 10,marginLeft:35,marginRight:38 },
    monthTitle: { fontSize: 22, fontWeight: 'bold', color: '#333' },

  
   dropdownButton: {
    
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "space-between",
  paddingVertical: 6,
  paddingHorizontal: 10,
  minWidth: 100,
  borderWidth: 1,
  borderColor: "#cecacaff",
  borderRadius: 6,
  marginRight:-10
  
},
    label: { fontSize: 16, color: "#333" },
    overlay: { flex: 1, justifyContent: "center", backgroundColor: "rgba(0,0,0,0.2)" },
    dropdownList: { marginTop: 4, marginHorizontal: 20, backgroundColor: "#fff", borderRadius: 8, padding: 4, elevation: 5 },
    option: { padding: 12, borderBottomWidth: 1, borderBottomColor: "#eee" },
    optionText: { fontSize: 14, color: "#333" },

    weekdaysRow: { flexDirection: 'row', justifyContent: 'space-around', marginHorizontal: 20, marginBottom: 5, 
      marginLeft: 9 },
    weekdayText: { width: 48, textAlign: 'center',
         fontSize: 14, color: '#f6ececff',marginTop:-1 },
  calendarContainer: { 
  backgroundColor: '#fff',
  marginHorizontal: 15,
  borderRadius: 12,
  padding: Platform.OS === 'ios' ? 0 : 10, 
  marginTop: 20,
  shadowColor: '#aca1a1ff',
  shadowOffset: { width: 0, height: 3 },
  shadowOpacity: 0.1,
  shadowRadius: 5,
  elevation: 3,
  marginRight: 25,
  marginLeft: 25
},

   dayBox: { 
  width: 46,          
  height: 75,         
           
  borderRadius: 4,    
  justifyContent: 'center', 
  alignItems: 'center', 
  backgroundColor: '#17cf8e33', 
  shadowColor: '#f9f4faff',     
  shadowOffset: { width: 4, height: 4 }, 
  shadowOpacity: 0.5, 
  shadowRadius: 3, 
  elevation: 3, 

   
},

    dayText: { fontSize: 14, color: '#020101ff',marginTop:-35 },
    dotLineContainer: { marginVertical: 20, alignItems: 'center', position: 'relative' },
    dotsRow: { flexDirection: 'row', justifyContent: 'space-around', alignItems: 'center', marginTop: 20, width: '100%' },
    dotItem: { flexDirection: 'column', alignItems: 'center' },
    dot1: { width: 10, height: 10, borderRadius: 10, marginBottom: 5 },
    dotLabel: { fontSize: 12, color: '#565D6D', textAlign: 'center' },
    lastContainer: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, marginTop: 10 },
});

export default Planner;
