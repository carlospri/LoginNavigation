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

  const submit = () => {
    const result = login({ email, password });
    setMessage(result.message);
    setIsSuccess(result.ok);

    if (result.ok) {
      setEmail('');
      setPassword('');
      navigation.navigate('Home');
    }
  };

  return {
    email,
    password,
    message,
    isSuccess,
    setEmail,
    setPassword,
    submit,
  };
};

export default useLoginForm;
