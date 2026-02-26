import React, { useState } from 'react';
import { View, TouchableOpacity, Text } from 'react-native';
import { Menu, Divider } from 'react-native-paper';
import { useAuth } from '../context/AuthContext';
import { LogOut, User as UserIcon } from 'lucide-react-native';

export const HeaderUserMenu = () => {
  const { user, showAuthModal, logout } = useAuth();
  const [visible, setVisible] = useState(false);

  const openMenu = () => setVisible(true);
  const closeMenu = () => setVisible(false);

  const handleLogout = () => {
    closeMenu();
    logout();
  };

  if (!user) {
    return (
      <TouchableOpacity onPress={showAuthModal} className="px-4 py-2">
        <Text className="text-indigo-600 font-medium">Login</Text>
      </TouchableOpacity>
    );
  }

  return (
    <View className="flex-row items-center px-2 mr-2">
      <Menu
        visible={visible}
        onDismiss={closeMenu}
        anchor={
          <TouchableOpacity onPress={openMenu} className="p-2 bg-slate-100 dark:bg-slate-800 rounded-full">
            <UserIcon size={20} color="#64748b" />
          </TouchableOpacity>
        }
      >
        <Menu.Item
          title={user.email}
          titleStyle={{ color: '#64748b', fontSize: 14 }}
          onPress={() => { }}
        />
        <Divider />
        <Menu.Item
          onPress={handleLogout}
          title="Logout"
          leadingIcon={() => <LogOut size={18} color="#ef4444" />}
          titleStyle={{ color: '#ef4444' }}
        />
      </Menu>
    </View>
  );
};
