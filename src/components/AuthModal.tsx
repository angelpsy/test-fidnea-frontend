import React, { useState } from 'react';
import { View, Modal } from 'react-native';
import { TextInput, Button, Text, IconButton, HelperText } from 'react-native-paper';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { authSchema, AuthFormData } from '../schemas/auth.schema';

export const AuthModal = () => {
  const { isAuthModalVisible, hideAuthModal, login } = useAuth();
  const [isRegisterMode, setIsRegisterMode] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const { control, handleSubmit, formState: { errors }, reset } = useForm<AuthFormData>({
    resolver: zodResolver(authSchema),
    defaultValues: { email: '', password: '' }
  });

  const onSubmit = async (data: AuthFormData) => {
    setErrorMsg('');
    setIsLoading(true);
    try {
      const endpoint = isRegisterMode ? '/auth/register' : '/auth/login';
      const response = await api.post(endpoint, {
        email: data.email,
        password: data.password,
      });

      const { accessToken, refreshToken } = response.data;
      await login(accessToken, refreshToken);
      reset();
      hideAuthModal();
      setIsRegisterMode(false);
    } catch (e: any) {
      setErrorMsg(e.response?.data?.error || 'Authentication failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const toggleMode = () => {
    setIsRegisterMode(!isRegisterMode);
    setErrorMsg('');
    reset();
  };

  const handleClose = () => {
    hideAuthModal();
    reset();
    setErrorMsg('');
    setIsRegisterMode(false);
  };

  return (
    <Modal
      visible={isAuthModalVisible}
      animationType="slide"
      transparent={true}
      onRequestClose={handleClose}
    >
      <View className="flex-1 justify-center items-center bg-black/50">
        <View className="w-11/12 bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-lg">
          <View className="flex-row justify-between items-center mb-6">
            <Text variant="headlineSmall" className="font-bold text-slate-900 dark:text-white">
              {isRegisterMode ? 'Create Account' : 'Welcome Back'}
            </Text>
            <IconButton icon="close" size={24} onPress={handleClose} />
          </View>

          {errorMsg ? (
            <Text className="text-red-500 text-center mb-4">{errorMsg}</Text>
          ) : null}

          <View className="mb-4">
            <Controller
              control={control}
              name="email"
              render={({ field: { onChange, onBlur, value } }) => (
                <TextInput
                  label="Email"
                  mode="outlined"
                  onBlur={onBlur}
                  onChangeText={onChange}
                  value={value}
                  error={!!errors.email}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  disabled={isLoading}
                  className="bg-white dark:bg-slate-700"
                />
              )}
            />
            <HelperText type="error" visible={!!errors.email}>
              {errors.email?.message}
            </HelperText>
          </View>

          <View className="mb-6">
            <Controller
              control={control}
              name="password"
              render={({ field: { onChange, onBlur, value } }) => (
                <TextInput
                  label="Password"
                  mode="outlined"
                  onBlur={onBlur}
                  onChangeText={onChange}
                  value={value}
                  error={!!errors.password}
                  secureTextEntry
                  disabled={isLoading}
                  className="bg-white dark:bg-slate-700"
                />
              )}
            />
            <HelperText type="error" visible={!!errors.password}>
              {errors.password?.message}
            </HelperText>
          </View>

          <Button
            mode="contained"
            onPress={handleSubmit(onSubmit)}
            loading={isLoading}
            disabled={isLoading}
            className="py-1 bg-indigo-600"
          >
            {isRegisterMode ? 'Register' : 'Login'}
          </Button>

          <Button
            mode="text"
            onPress={toggleMode}
            disabled={isLoading}
            className="mt-2"
          >
            {isRegisterMode
              ? 'Already have an account? Login here'
              : 'Need an account? Register here'}
          </Button>
        </View>
      </View>
    </Modal>
  );
};
