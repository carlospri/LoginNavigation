import { ScrollView, Text, View } from 'react-native';
import Button from '../components/Button';
import FormInput from '../components/FormInput';
import GlobalStyles from '../theme/GlobalStyles';
import useLoginForm from '../hooks/useLoginForm';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../routes/types';

const LoginScreen = () => {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const {
    email,
    password,
    message,
    isSuccess,
    setEmail,
    setPassword,
    submit,
  } = useLoginForm();

  return (
    <ScrollView
      style={GlobalStyles.container}
      contentContainerStyle={GlobalStyles.screen}
      keyboardShouldPersistTaps="handled"
    >
      <View style={GlobalStyles.card}>
        <Text style={GlobalStyles.title}>Bienvenido de nuevo</Text>
        <Text style={GlobalStyles.subtitle}>
          Entra con un usuario registrado en memoria y revisa tu sesión.
        </Text>

        {!!message && (
          <View
            style={[
              GlobalStyles.messageBox,
              isSuccess ? GlobalStyles.successBox : GlobalStyles.errorBox,
            ]}
          >
            <Text
              style={isSuccess ? GlobalStyles.successText : GlobalStyles.errorText}
            >
              {message}
            </Text>
          </View>
        )}

        <FormInput
          label="Correo electrónico"
          value={email}
          onChangeText={setEmail}
          placeholder="demo@navigation.app"
          autoCapitalize="none"
          keyboardType="email-address"
          autoCorrect={false}
          textContentType="emailAddress"
        />

        <FormInput
          label="Contraseña"
          value={password}
          onChangeText={setPassword}
          placeholder="••••••••"
          secureTextEntry
          autoCapitalize="none"
          textContentType="password"
        />

        <Button label="Entrar" onPress={submit} />
        <Button
          label="Crear cuenta"
          variant="secondary"
          onPress={() => navigation.navigate('Register')}
        />
      </View>
    </ScrollView>
  );
};

export default LoginScreen;
