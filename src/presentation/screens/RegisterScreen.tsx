import { ScrollView, Text, View } from 'react-native';
import Button from '../components/Button';
import FormInput from '../components/FormInput';
import GlobalStyles from '../theme/GlobalStyles';
import useRegisterForm from '../hooks/useRegisterForm';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../routes/types';

const RegisterScreen = () => {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const {
    name,
    email,
    password,
    confirmPassword,
    message,
    isSuccess,
    setName,
    setEmail,
    setPassword,
    setConfirmPassword,
    submit,
  } = useRegisterForm();

  return (
    <ScrollView
      style={GlobalStyles.container}
      contentContainerStyle={GlobalStyles.screen}
      keyboardShouldPersistTaps="handled"
    >
      <View style={GlobalStyles.card}>
        <Text style={GlobalStyles.title}>Crear cuenta</Text>
        <Text style={GlobalStyles.subtitle}>
          Registra un usuario nuevo y úsalo al instante en esta sesión.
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
          label="Nombre completo"
          value={name}
          onChangeText={setName}
          placeholder="Juan Pérez"
          autoCapitalize="words"
        />

        <FormInput
          label="Correo electrónico"
          value={email}
          onChangeText={setEmail}
          placeholder="juan@correo.com"
          autoCapitalize="none"
          keyboardType="email-address"
          autoCorrect={false}
          textContentType="emailAddress"
        />

        <FormInput
          label="Contraseña"
          value={password}
          onChangeText={setPassword}
          placeholder="Crea una contraseña"
          secureTextEntry
          autoCapitalize="none"
          textContentType="newPassword"
        />

        <FormInput
          label="Confirmar contraseña"
          value={confirmPassword}
          onChangeText={setConfirmPassword}
          placeholder="Repite tu contraseña"
          secureTextEntry
          autoCapitalize="none"
          textContentType="newPassword"
        />

        <Button label="Registrar" onPress={submit} />
        <Button
          label="Ya tengo cuenta"
          variant="secondary"
          onPress={() => navigation.navigate('Login')}
        />
      </View>
    </ScrollView>
  );
};

export default RegisterScreen;
