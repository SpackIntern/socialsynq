import React, { useRef, useEffect } from "react";
import { View, TouchableOpacity, Animated, useColorScheme } from "react-native";
import { createBottomTabNavigator, BottomTabBarProps } from "@react-navigation/bottom-tabs";
import { useTheme } from "@react-navigation/native";
import { Appcolor } from "../Theme/Colors";

// Icons
import HomeIcon from "../assets/svg/HomeIcon";
import PlannerIcon from "../assets/svg/Planner";
import PostIcon from "../assets/svg/Post";
import ProjectIcon from "../assets/svg/Project";
import AgencyIcon from "../assets/svg/Agency";

// Screens
import Home from "../Screens/Home";
import Planner from "../Screens/Planner";
import Post from "../Screens/Post";
import Project from "../Screens/Project";
import Agency from "../Screens/Agency";

import { createNativeStackNavigator } from "@react-navigation/native-stack";
import Card from "../Screens/Card";

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

// Stack per tab
const HomeStack = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="Home" component={Home} />
  </Stack.Navigator>
);

const PlannerStack = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="Planner" component={Planner} />
  </Stack.Navigator>
);

const AgencyStack = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="Agency" component={Agency} />
  </Stack.Navigator>
);

const PostStack = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="Post" component={Post} />
  </Stack.Navigator>
);

const ProjectStack = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="Project" component={Project} />
  </Stack.Navigator>
);


function MyTabBar({ state, descriptors, navigation }: BottomTabBarProps) {
  const { colors } = useTheme();
const isDarkMode = useColorScheme() === "dark";
const themeColors = isDarkMode ? Appcolor.dark : Appcolor.light;


  const getIcon = (routeName: string, focused: boolean) => {
    const color = focused ? colors.primary : colors.text;
    switch (routeName) {
      case "Home": return <HomeIcon color={themeColors.background} size={24} />;
      case "Planner": return <PlannerIcon color={themeColors.background} size={24} />;
      case "Post": return <PostIcon color={Appcolor.dark.color} size={28} />;
      case "Project": return <ProjectIcon color={color} size={24} />;
      case "Agency": return <AgencyIcon color={color} size={24} />;
      default: return null;
    }
  };

  return (
    <View style={{ flexDirection: "row", backgroundColor: themeColors.background,  }}>
      {state.routes.map((route, index) => {
        const isFocused = state.index === index;
        const notchAnim = useRef(new Animated.Value(isFocused ? 1 : 0)).current;

        useEffect(() => {
          Animated.timing(notchAnim, { toValue: isFocused ? 1 : 0, duration: 400, useNativeDriver: true }).start();
        }, [isFocused]);

        const onPress = () => {
          const event = navigation.emit({ type: "tabPress", target: route.key, canPreventDefault: true });
          if (!isFocused && !event.defaultPrevented) navigation.navigate(route.name);
        };

        return (
          <TouchableOpacity
            key={route.key}
            activeOpacity={1}
            onPress={onPress}
            style={{
              flex: 1,
              padding: 10,
              alignItems: "center",
              justifyContent: "center",
              marginBottom: 50,
              backgroundColor: themeColors.color,
              height: 66,
              overflow: "hidden",
              borderTopLeftRadius: index === 0 ? 10 : 0,
              borderTopRightRadius: index === state.routes.length - 1 ? 10 : 0,
            }}
          >
            {/* Animated notch */}
            <Animated.View style={{
              opacity: notchAnim,
              transform: [{ translateX: notchAnim.interpolate({ inputRange: [0, 1], outputRange: [-10, 10] }) }],
              position: "absolute",
              top: -30,
              alignSelf: "center",
              alignItems: "center",
            }}>
              <View style={{ backgroundColor:themeColors.background , width: 58, height: 29, borderTopLeftRadius: 3,
                 borderBottomLeftRadius: 8, transform: [{ rotate: "-45deg" }], left:-1 }} />
              <View style={{ height: 6, width: 6, backgroundColor:themeColors.color ,
                 borderRadius: 50, marginTop: 2, left:-11 }} />
            </Animated.View>

            {/* Icon only */}
            <View style={{ justifyContent: "flex-end", alignItems: "center", marginTop: 20 }}>
              {isFocused && 
              <View style={{ position: "absolute", top: -10, right:13, width: 12, height: 12, borderRadius: 9,
               backgroundColor: colors.primary }} />}
              {getIcon(route.name, isFocused)}
               <Animated.Text
  style={{
    fontSize: 12,
    color: themeColors.background,  
    fontWeight: isFocused ? "600" : "400",
    marginTop: 4,
  }}
>

    {route.name}
  </Animated.Text>
            </View>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

export default function MyTabs() {
  return (
    <Tab.Navigator
      screenOptions={{ headerShown: false }} 
      tabBar={(props) => <MyTabBar {...props} />}
    >
      <Tab.Screen name="Home" component={Home} />
      <Tab.Screen name="Planner" component={Planner} />
      <Tab.Screen name="Agency" component={Agency} />
      <Tab.Screen name="Post" component={Post} />
      <Tab.Screen name="Project" component={Project} />
      {/* <Tab.Screen name="Card" component={Card} /> */}
    </Tab.Navigator>
  );
}

