import React, { useState } from 'react';
import { View, FlatList, RefreshControl, Alert } from 'react-native';
import { FAB, Searchbar, Text, ActivityIndicator } from 'react-native-paper';
import { useTasks, useDeleteTask } from '../hooks/useTasks';
import { TaskCard } from '../components/TaskCard';
import { Plus } from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';

export const TaskListScreen = () => {
  const navigation = useNavigation<any>();
  const [searchQuery, setSearchQuery] = useState('');
  const [search, setSearch] = useState('');
  const { data: tasks, isLoading, refetch } = useTasks({ title: search });
  const deleteTaskMutation = useDeleteTask();

  React.useEffect(() => {
    const handler = setTimeout(() => {
      setSearch(searchQuery);
    }, 300);

    return () => clearTimeout(handler);
  }, [searchQuery]);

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
    <TaskCard
      task={item}
      onEdit={(task) => navigation.navigate('TaskForm', { taskId: task.id })}
      onDelete={handleDelete}
      onPress={() => navigation.navigate('TaskForm', { taskId: item.id })}
    />
  );

  return (
    <View className="flex-1 bg-slate-50 dark:bg-slate-900">
      <View className="px-4 pt-4 pb-2">
        <View
          className="overflow-hidden bg-white dark:bg-slate-800"
          style={{
            borderRadius: 12,
            elevation: 3,
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.1,
            shadowRadius: 3,
          }}
        >
          <Searchbar
            placeholder="Search tasks..."
            onChangeText={setSearchQuery}
            value={searchQuery}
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
      </View>

      {isLoading ? (
        <View className="flex-1 justify-center items-center">
          <ActivityIndicator size="large" />
        </View>
      ) : (
        <FlatList
          data={tasks}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          ItemSeparatorComponent={() => <View style={{ height: 12 }} />}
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

      <FAB
        icon={() => <Plus color="white" />}
        className="absolute bottom-6 right-6 bg-indigo-600"
        onPress={() => navigation.navigate('TaskForm')}
      />
    </View>
  );
};
