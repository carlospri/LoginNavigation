import { useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useAuth } from './useAuth';
import type { RootStackParamList } from '../routes/types';

const useLoginForm = () => {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const submit = async () => {
    setIsLoading(true);
    try {
      const result = await login({ email, password });
      setMessage(result.message);
      setIsSuccess(result.ok);

      if (result.ok) {
        setEmail('');
        setPassword('');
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
    email,
    password,
    message,
    isSuccess,
    isLoading,
    setEmail,
    setPassword,
    submit,
  };
};

export default useLoginForm;
