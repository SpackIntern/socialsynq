import React, { useEffect, useRef, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Modal,
  FlatList,
  StyleSheet,
  Animated,
} from "react-native";
import SvgCube from "../assets/svg/SvgCube";
import SvgDropdown from "../assets/svg/SvgDropdown";

const Dropdown: React.FC = () => {
  const [visible, setVisible] = useState(false);
  const [selected, setSelected] = useState("Spack digi");

  const options: string[] = ["Spack digi", "Option 2", "Option 3"];
const rotateAnim = useRef(new Animated.Value(0)).current;
useEffect(() => {
  Animated.timing(rotateAnim, {
    toValue: visible ? 1 : 0,   
    duration: 200,
    useNativeDriver: true,
  }).start();
}, [visible]);
const rotate = rotateAnim.interpolate({
  inputRange: [0, 1],
  outputRange: ["0deg", "180deg"], 
});

  return (
    <View style={{ padding: 15 }}>
      <TouchableOpacity
  style={styles.dropdown}
  onPress={() => setVisible(!visible)} 
  activeOpacity={0.8}
>
  <View style={styles.row}>
    <SvgCube width={40} height={20} />
    <Text style={styles.label}>{selected}</Text>
  </View>

  <Animated.View style={{ transform: [{ rotate }] }}>
 
    <SvgDropdown  width={16} height={16} color="black" />
  </Animated.View>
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
                    setSelected(item);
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

const styles = StyleSheet.create({
  dropdown: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#E6F5F1",
    borderWidth: 1,
    borderColor: "#dfe8e1ff",
    borderRadius: 6,
    minWidth: 200,
    marginTop: 20,
    padding: 15,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
  },
  label: {
    marginLeft: 8,
    fontSize: 16,
    color: "#222",
  },
  overlay: {
    flex: 1,
    justifyContent: "center",
    backgroundColor: "rgba(0,0,0,0.2)",
  },
  dropdownList: {
    marginTop:-430,
    marginHorizontal: 40,
    backgroundColor: "#fff",
    borderRadius: 8,
    padding: 8,
    elevation: 5,
    marginRight:18,
    marginLeft:60
  },
  option: {
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  optionText: {
    fontSize: 16,
    color: "#333",
  },
});

export default Dropdown;
