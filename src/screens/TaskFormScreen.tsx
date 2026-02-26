import React, { useEffect, useState, useRef } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { View, ScrollView, Animated } from 'react-native';
import { TextInput, Button, SegmentedButtons, HelperText, useTheme, Text } from 'react-native-paper';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { TaskStatus } from '../types/task';
import { useCreateTask, useUpdateTask, useTask } from '../hooks/useTasks';
import { Plus } from 'lucide-react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { getStatusText } from '../utils/taskUtils';

const taskSchema = z.object({
  title: z.string().min(1, 'Title is required').max(100),
  description: z.string().max(500).optional(),
  status: z.nativeEnum(TaskStatus),
});

type TaskFormData = z.infer<typeof taskSchema>;

export const TaskFormScreen = () => {
  const theme = useTheme();
  const navigation = useNavigation();
  const route = useRoute<any>();
  const taskId = route.params?.taskId;
  const isEditing = !!taskId;

  const { data: initialData, isLoading } = useTask(taskId);
  const createTask = useCreateTask();
  const updateTask = useUpdateTask();

  const [showSkeleton, setShowSkeleton] = useState(false);
  const loadingStartTime = useRef(Date.now());
  const skeletonTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const isSkeletonVisible = useRef(false);

  useEffect(() => {
    if (isLoading) {
      loadingStartTime.current = Date.now();
      isSkeletonVisible.current = false;
      setShowSkeleton(false);

      skeletonTimeoutRef.current = setTimeout(() => {
        isSkeletonVisible.current = true;
        setShowSkeleton(true);
      }, 100);
    } else {
      if (skeletonTimeoutRef.current) clearTimeout(skeletonTimeoutRef.current);

      if (isSkeletonVisible.current) {
        const timeElapsed = Date.now() - loadingStartTime.current;
        const remainingTime = Math.max(0, 300 - timeElapsed);
        skeletonTimeoutRef.current = setTimeout(() => {
          isSkeletonVisible.current = false;
          setShowSkeleton(false);
        }, remainingTime);
      } else {
        setShowSkeleton(false);
      }
    }

    return () => {
      if (skeletonTimeoutRef.current) {
        clearTimeout(skeletonTimeoutRef.current);
      }
    };
  }, [isLoading]);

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
  }

  return (
    <ScrollView className="flex-1 bg-white dark:bg-slate-900 p-4">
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
              buttons={[
                { value: TaskStatus.OPEN, label: getStatusText(TaskStatus.OPEN) },
                { value: TaskStatus.IN_PROGRESS, label: getStatusText(TaskStatus.IN_PROGRESS) },
                { value: TaskStatus.COMPLETED, label: getStatusText(TaskStatus.COMPLETED) },
                { value: TaskStatus.ARCHIVED, label: getStatusText(TaskStatus.ARCHIVED) },
              ]}
            />
          )}
        />
      </View>

      <Button
        mode="contained"
        onPress={handleSubmit(onSubmit)}
        loading={isSubmitting}
        disabled={isSubmitting}
        className="py-1 bg-indigo-600"
      >
        {isEditing ? 'Update Task' : 'Create Task'}
      </Button>
    </ScrollView>
  );
};
