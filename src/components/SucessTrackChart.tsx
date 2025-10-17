import React, { useEffect, useState } from 'react';
import { View, Text, useColorScheme } from 'react-native';
import { BarChart } from 'react-native-gifted-charts';
import { Appcolor } from '../Theme/Colors';
  
export default function SuccessTrackChart() {
  const isDarkMode = useColorScheme() === "dark";
  const themeColors = isDarkMode ? Appcolor.dark: Appcolor.light;
  const [animatedData, setAnimatedData] = useState([
    {
      stacks: [
        { value: 0, color: '#0891B2', borderBottomLeftRadius: 0, borderBottomRightRadius: 0 },
        { value: 0, color: '#B3D4F5', borderTopLeftRadius: 0, borderTopRightRadius: 0 },
      ],
      label: 'PR1',
    },
    {
      stacks: [
        { value: 0, color: '#0891B2', borderBottomLeftRadius: 0, borderBottomRightRadius: 0 },
        { value: 0, color: '#B3D4F5', borderTopLeftRadius: 0, borderTopRightRadius: 0 },
      ],
      label: 'PR2',
    },
    {
      stacks: [
        { value: 0, color: '#0891B2', borderBottomLeftRadius: 0, borderBottomRightRadius: 0 },
        { value: 0, color: '#B3D4F5', borderTopLeftRadius: 0, borderTopRightRadius: 0 },
      ],
      label: 'PR3',
    },
  ]);

  const targetData = [
    {
      stacks: [
        { value: 40, color: '#0891B2' },
        { value: 40, color: '#A7D9DB' },
      ],
      label: 'PR1',
    },
    {
      stacks: [
        { value: 20, color: '#0891B2' },
        { value: 60, color: '#A7D9DB' },
      ],
      label: 'PR2',
    },
    {
      stacks: [
        { value: 60, color: '#0891B2' },
        { value: 20, color: '#A7D9DB' },
      ],
      label: 'PR3',
    },
  ];

  useEffect(() => {
    let progress = 0;
    const interval = setInterval(() => {
      progress += 5;
      if (progress > 100) {
        progress = 100;
        clearInterval(interval);
      }

      const radius = (6 * progress) / 100;

      setAnimatedData(
        targetData.map(item => ({
          ...item,
          stacks: item.stacks.map((stack, i) => {
            if (i === 0) {
              return {
                ...stack,
                value: (stack.value * progress) / 100,
                borderBottomLeftRadius: radius,
                borderBottomRightRadius: radius,
              };
            } else {
              return {
                ...stack,
                value: (stack.value * progress) / 100,
                borderTopLeftRadius: radius,
                borderTopRightRadius: radius,
              };
            }
          }),
        }))
      );
    }, 5);

    return () => clearInterval(interval);
  }, []);

  return (
    <View style={{ padding: 20 }}>
      <Text style={{ fontSize: 20, fontWeight: '700', marginBottom: 12, color: themeColors.color  }}>
        Success Track
      </Text>

    
      <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 12 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', marginRight: 20 }}>
          <View style={{ width: 12, height: 12, backgroundColor: '#0891B2', borderRadius: 3, marginRight: 6 }} />
          <Text style={{ color: themeColors.color }}>Mastered</Text>
        </View>
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <View style={{ width: 12, height: 12, backgroundColor: '#A7D9Db', borderRadius: 3, marginRight: 6 }} />
          <Text style={{ color: themeColors.color}}>In Progress</Text>
        </View>
      </View>

      <BarChart
        stackData={animatedData}
        barWidth={40}
        spacing={40}
        maxValue={80}
        noOfSections={5}
        yAxisThickness={0}
        xAxisColor="#ccc"   
        rulesColor="#decfcfff"
        rulesType="dashed"
        dashWidth={4}
        dashGap={4}
         rulesLength={200}   
      />
    </View>
  );
}
