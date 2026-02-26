import React from 'react';
import { View } from 'react-native';

export const TaskFormSkeleton = () => {
  return (
    <View className="flex-1 bg-white dark:bg-slate-900 p-4">
      <View className="mb-6 h-14 bg-slate-200 dark:bg-slate-800 rounded-md animate-pulse" />
      <View className="mb-6 h-32 bg-slate-200 dark:bg-slate-800 rounded-md animate-pulse" />
      <View className="mb-8">
        <View className="mb-2 h-4 w-16 bg-slate-200 dark:bg-slate-800 rounded animate-pulse" />
        <View className="h-10 bg-slate-200 dark:bg-slate-800 rounded animate-pulse" />
      </View>
      <View className="h-12 bg-slate-200 dark:bg-slate-800 rounded-full animate-pulse" />
    </View>
  );
};
