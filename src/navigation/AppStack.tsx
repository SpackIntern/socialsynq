import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import Card from '../Screens/Card';
import MyTabs from './MyTabs';
import PlanViewer from '../Screens/PlanViewer';
import Feedback from '../components/FeedBack';

const Stack = createNativeStackNavigator();

export default function AppStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Tabs" component={MyTabs} />
      <Stack.Screen name="Card" component={Card} /> 
        <Stack.Screen name="PlanViewer" component={PlanViewer} /> 
        
    </Stack.Navigator>
  );
}
