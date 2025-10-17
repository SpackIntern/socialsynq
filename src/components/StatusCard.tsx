import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import SvgDropdown from "../assets/svg/SvgDropdown";

interface StatusCardProps {
  count: string | number;
  label: string;
  backgroundColor?: string;
}

const StatusCard: React.FC<StatusCardProps> = ({
  count,
  label,
  backgroundColor = "#FFEB99",
}) => {
  return (
   <TouchableOpacity style={[styles.card, { backgroundColor }]}>
  {/* First row: count */}
  <View>
    <Text style={styles.count}>{count}</Text>
  </View>

  {/* Second row: label + icon */}
  <View style={styles.row}>
    <Text style={styles.label}>{label}</Text>
    <SvgDropdown width={16} height={16} color="black" style={{ transform: [{ rotate: "-90deg" }] }} />
  </View>
</TouchableOpacity>



  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: 10,
    padding: 20,
    
    elevation: 3,
    backgroundColor: "#FFEA99"
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between", 
    marginTop: 8, 
  },
  count: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#000",
  },
  label: {
    fontSize: 14,
    color: "#666",
  },
});


export default StatusCard;
