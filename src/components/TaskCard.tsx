import React from 'react';
import { View } from 'react-native';
import { Card, Text, IconButton, Chip } from 'react-native-paper';
import { Task } from '../types/task';
import { Trash2, Edit } from 'lucide-react-native';
import { getStatusColor, getStatusText } from '../utils/taskUtils';
import { useAuth } from '../context/AuthContext';

interface TaskCardProps {
  task: Task;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
  onPress: () => void;
}

export const TaskCard = ({ task, onEdit, onDelete, onPress }: TaskCardProps) => {
  const { user } = useAuth();
  const canEdit = !!user;

  return (
    <Card
      className="bg-white dark:bg-slate-800 border-l-4"
      style={{
        borderLeftColor: getStatusColor(task.status),
        elevation: 1,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 2,
      }}
      onPress={onPress}
    >
      <Card.Content className="p-3">
        <View className="flex-row justify-between items-start">
          <View className="flex-1 mr-2">
            <Text variant="titleMedium" className="font-bold text-slate-900 dark:text-white leading-tight">
              {task.title}
            </Text>
            {task.description && (
              <Text variant="bodySmall" numberOfLines={2} className="text-slate-500 dark:text-slate-400 mt-1">
                {task.description}
              </Text>
            )}
          </View>
          <View className="flex-row items-center">
            {canEdit && (
              <>
                <IconButton
                  icon={() => <Edit size={18} color="#94a3b8" />}
                  onPress={() => onEdit(task)}
                  size={24}
                  style={{ margin: 0, padding: 0 }}
                />
                <IconButton
                  icon={() => <Trash2 size={18} color="#ef4444" />}
                  onPress={() => onDelete(task.id)}
                  size={24}
                  style={{ margin: 0, padding: 0 }}
                />
              </>
            )}
          </View>
        </View>

        <View className="flex-row justify-between items-center mt-3">
          <Chip
            textStyle={{
              fontSize: 10,
              color: 'white',
              lineHeight: 14,
              marginVertical: 0,
              paddingVertical: 0,
            }}
            style={{
              backgroundColor: getStatusColor(task.status),
              height: 22,
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            {getStatusText(task.status)}
          </Chip>
          <Text variant="labelSmall" className="text-slate-400 italic">
            {new Date(task.createdAt).toLocaleDateString()}
          </Text>
        </View>
      </Card.Content>
    </Card>
  );
};
