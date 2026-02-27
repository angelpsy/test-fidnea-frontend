import React, { useState } from 'react';
import { View, FlatList, RefreshControl, Alert, useWindowDimensions } from 'react-native';
import { FAB, Text, ActivityIndicator } from 'react-native-paper';
import { useTasks, useDeleteTask } from '../hooks/useTasks';
import { useDebounce } from '../hooks/useDebounce';
import { TaskCard } from '../components/TaskCard';
import { CustomSearchBar } from '../components/CustomSearchBar';
import { Plus } from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';
import { useAuth } from '../context/AuthContext';
import { RESPONSIVE } from '../constants/responsive';

export const TaskListScreen = () => {
  const navigation = useNavigation<any>();
  const { user } = useAuth();
  const { width } = useWindowDimensions();
  const isWide = width >= RESPONSIVE.TABLET_MIN_WIDTH;
  const numColumns = isWide ? 2 : 1;
  const containerStyle = isWide
    ? { flex: 1, width: '100%' as const, maxWidth: RESPONSIVE.MAX_CONTENT_WIDTH, alignSelf: 'center' as const }
    : { flex: 1 };
  const [searchQuery, setSearchQuery] = useState('');
  const debouncedSearch = useDebounce(searchQuery, 300);
  const { data: tasks, isLoading, refetch } = useTasks({ title: debouncedSearch });
  const deleteTaskMutation = useDeleteTask();

  const handleDelete = (id: string) => {
    Alert.alert(
      'Delete Task',
      'Are you sure you want to delete this task?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => deleteTaskMutation.mutate(id)
        },
      ]
    );
  };

  const renderItem = ({ item }: any) => (
    <View style={{ flex: 1, marginHorizontal: numColumns > 1 ? 6 : 0, marginBottom: 12 }}>
      <TaskCard
        task={item}
        onEdit={(task) => navigation.navigate('TaskForm', { taskId: task.id })}
        onDelete={handleDelete}
        onPress={() => navigation.navigate('TaskForm', { taskId: item.id })}
      />
    </View>
  );

  return (
    <View className="flex-1 bg-slate-50 dark:bg-slate-900">
      <View style={containerStyle}>
        <View className="px-4 pt-4 pb-2">
          <CustomSearchBar
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholder="Search tasks..."
          />
        </View>

        {isLoading ? (
          <View className="flex-1 justify-center items-center">
            <ActivityIndicator size="large" />
          </View>
        ) : (
          <FlatList
            key={`tasks-${numColumns}`}
            data={tasks}
            keyExtractor={(item) => item.id}
            renderItem={renderItem}
            numColumns={numColumns}
            columnWrapperStyle={numColumns > 1 ? { paddingHorizontal: 10 } : undefined}
            contentContainerStyle={{ padding: 16, paddingBottom: 100 }}
            refreshControl={
              <RefreshControl refreshing={isLoading} onRefresh={refetch} />
            }
            ListEmptyComponent={
              <View className="flex-1 items-center justify-center pt-20">
                <Text className="text-slate-400">No tasks found</Text>
              </View>
            }
          />
        )}
      </View>

      {user && (
        <FAB
          icon={() => <Plus color="white" />}
          className="absolute bottom-6 right-6 bg-indigo-600"
          onPress={() => navigation.navigate('TaskForm')}
        />
      )}
    </View>
  );
};
