import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { TaskListScreen } from '../screens/TaskListScreen';
import { TaskFormScreen } from '../screens/TaskFormScreen';
import { HeaderUserMenu } from '../components/HeaderUserMenu';

const Stack = createStackNavigator();

export const RootNavigator = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: {
          elevation: 0,
          shadowOpacity: 0,
          borderBottomWidth: 1,
        },
        headerRight: () => <HeaderUserMenu />,
      }}
    >
      <Stack.Screen
        name="TaskList"
        component={TaskListScreen}
        options={{ title: 'My Tasks' }}
      />
      <Stack.Screen
        name="TaskForm"
        component={TaskFormScreen}
        options={({ route }: any) => ({
          title: route.params?.taskId ? 'Edit Task' : 'New Task'
        })}
      />
    </Stack.Navigator>
  );
};
