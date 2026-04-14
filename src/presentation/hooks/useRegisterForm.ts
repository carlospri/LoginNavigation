import { useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useAuth } from './useAuth';
import type { RootStackParamList } from '../routes/types';

const useRegisterForm = () => {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { register } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [message, setMessage] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const submit = async () => {
    if (password !== confirmPassword) {
      setMessage('Las contraseñas no coinciden.');
      setIsSuccess(false);
      return;
    }

    setIsLoading(true);
    try {
      const result = await register({ name, email, password });
      setMessage(result.message);
      setIsSuccess(result.ok);

      if (result.ok) {
        setName('');
        setEmail('');
        setPassword('');
        setConfirmPassword('');
        navigation.navigate('Home');
      }
    } catch (error) {
      setMessage('Error de conexión');
      setIsSuccess(false);
    } finally {
      setIsLoading(false);
    }
  };

  return {
    name,
    email,
    password,
    confirmPassword,
    message,
    isSuccess,
    isLoading,
    setName,
    setEmail,
    setPassword,
    setConfirmPassword,
    submit,
  };
};

export default useRegisterForm;
