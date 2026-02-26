import React from 'react';
import { View, StyleProp, ViewStyle } from 'react-native';
import { Searchbar } from 'react-native-paper';

interface CustomSearchBarProps {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  style?: StyleProp<ViewStyle>;
}

export const CustomSearchBar = ({ value, onChangeText, placeholder = 'Search...', style }: CustomSearchBarProps) => {
  return (
    <View
      className="overflow-hidden bg-white dark:bg-slate-800"
      style={[
        {
          borderRadius: 12,
          elevation: 3,
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.1,
          shadowRadius: 3,
        },
        style,
      ]}
    >
      <Searchbar
        placeholder={placeholder}
        onChangeText={onChangeText}
        value={value}
        mode="bar"
        elevation={0}
        style={{
          backgroundColor: 'transparent',
          height: 48,
        }}
        inputStyle={{
          minHeight: 0,
        }}
      />
    </View>
  );
};
