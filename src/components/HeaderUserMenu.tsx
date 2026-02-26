import React from 'react';
import { View, TouchableOpacity, Text } from 'react-native';
import { useAuth } from '../context/AuthContext';
import { LogOut, User as UserIcon } from 'lucide-react-native';

export const HeaderUserMenu = () => {
  const { user, showAuthModal, logout } = useAuth();

  if (!user) {
    return (
      <TouchableOpacity onPress={showAuthModal} className="px-4 py-2">
        <Text className="text-indigo-600 font-medium">Login</Text>
      </TouchableOpacity>
    );
  }

  return (
    <View className="flex-row items-center px-4 space-x-3">
      <View className="flex-row items-center space-x-1">
        <UserIcon size={16} color="#64748b" />
        <Text className="text-slate-600 text-sm hidden sm:flex">{user.email}</Text>
      </View>
      <TouchableOpacity onPress={logout} className="p-2">
        <LogOut size={20} color="#ef4444" />
      </TouchableOpacity>
    </View>
  );
};
