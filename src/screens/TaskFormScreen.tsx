import React, { useEffect } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { View, ScrollView, Animated, useWindowDimensions } from 'react-native';
import { TextInput, Button, SegmentedButtons, HelperText, Text } from 'react-native-paper';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { TaskStatus } from '../types/task';
import { useCreateTask, useUpdateTask, useTask } from '../hooks/useTasks';
import { useDelayedSkeleton } from '../hooks/useDelayedSkeleton';
import { TaskFormSkeleton } from '../components/TaskFormSkeleton';
import { useNavigation, useRoute } from '@react-navigation/native';
import { TASK_STATUS_OPTIONS } from '../utils/taskUtils';
import { useAuth } from '../context/AuthContext';
import { RESPONSIVE } from '../constants/responsive';

const taskSchema = z.object({
  title: z.string().min(1, 'Title is required').max(100),
  description: z.string().max(500).optional(),
  status: z.nativeEnum(TaskStatus),
});

type TaskFormData = z.infer<typeof taskSchema>;

export const TaskFormScreen = () => {
  const navigation = useNavigation();
  const route = useRoute<any>();
  const taskId = route.params?.taskId;
  const isEditing = !!taskId;
  const { user } = useAuth();
  const canEdit = !!user;
  const { width } = useWindowDimensions();
  const isWide = width >= RESPONSIVE.TABLET_MIN_WIDTH;

  const { data: initialData, isLoading } = useTask(taskId);
  const createTask = useCreateTask();
  const updateTask = useUpdateTask();

  const showSkeleton = useDelayedSkeleton(isLoading);

  const { control, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<TaskFormData>({
    resolver: zodResolver(taskSchema),
    defaultValues: {
      title: '',
      description: '',
      status: TaskStatus.OPEN,
    },
  });

  useEffect(() => {
    if (initialData) {
      reset({
        title: initialData.title,
        description: initialData.description || '',
        status: initialData.status,
      });
    }
  }, [initialData, reset]);

  const onSubmit = async (data: TaskFormData) => {
    try {
      if (isEditing) {
        await updateTask.mutateAsync({ id: taskId, data });
      } else {
        await createTask.mutateAsync(data);
      }
      navigation.goBack();
    } catch (error) {
      console.error('Failed to save task:', error);
    }
  };

  if (showSkeleton) {
    return <TaskFormSkeleton />;
  }

  return (
    <ScrollView
      className="flex-1 bg-white dark:bg-slate-900"
      contentContainerStyle={{ padding: 16, paddingBottom: 24 }}
    >
      <View
        style={
          isWide
            ? { width: '100%', maxWidth: RESPONSIVE.READABLE_FORM_MAX_WIDTH, alignSelf: 'center' }
            : undefined
        }
      >
        <View className="mb-6">
          <Controller
            control={control}
            name="title"
            render={({ field: { onChange, onBlur, value } }) => (
              <View>
                <TextInput
                  label="Title"
                  onBlur={onBlur}
                  onChangeText={onChange}
                  value={value}
                  error={!!errors.title}
                  mode="outlined"
                  disabled={!canEdit}
                  className="bg-white dark:bg-slate-800"
                />
                <HelperText type="error" visible={!!errors.title}>
                  {errors.title?.message}
                </HelperText>
              </View>
            )}
          />
        </View>

        <View className="mb-6">
          <Controller
            control={control}
            name="description"
            render={({ field: { onChange, onBlur, value } }) => (
              <View>
                <TextInput
                  label="Description (Optional)"
                  onBlur={onBlur}
                  onChangeText={onChange}
                  value={value}
                  multiline
                  numberOfLines={4}
                  error={!!errors.description}
                  mode="outlined"
                  disabled={!canEdit}
                  className="bg-white dark:bg-slate-800"
                />
                <HelperText type="error" visible={!!errors.description}>
                  {errors.description?.message}
                </HelperText>
              </View>
            )}
          />
        </View>

        <View className="mb-8">
          <Text variant="labelLarge" className="mb-2 text-slate-500 dark:text-slate-400">Status</Text>
          <Controller
            control={control}
            name="status"
            render={({ field: { onChange, value } }) => (
              <SegmentedButtons
                value={value}
                onValueChange={onChange}
                buttons={TASK_STATUS_OPTIONS.map(opt => ({ ...opt, disabled: !canEdit }))}
              />
            )}
          />
        </View>

        {canEdit && (
          <Button
            mode="contained"
            onPress={handleSubmit(onSubmit)}
            loading={isSubmitting}
            disabled={isSubmitting}
            className="py-1 bg-indigo-600"
          >
            {isEditing ? 'Update Task' : 'Create Task'}
          </Button>
        )}
      </View>
    </ScrollView>
  );
};
