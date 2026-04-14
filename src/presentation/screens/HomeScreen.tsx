import { Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import Button from '../components/Button';
import GlobalStyles from '../theme/GlobalStyles';
import { useAuth } from '../hooks/useAuth';
import type { RootStackParamList } from '../routes/types';

const HomeScreen = () => {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { currentUser, logout, users } = useAuth();
  const initials = currentUser
    ? currentUser.name
        .split(' ')
        .map((part) => part[0])
        .slice(0, 2)
        .join('')
        .toUpperCase()
    : 'LN';

  return (
    <View style={GlobalStyles.container}>
      <View style={GlobalStyles.screen}>
        <View style={GlobalStyles.heroCard}>
          <View style={GlobalStyles.avatar}>
            <Text style={GlobalStyles.avatarText}>{initials}</Text>
          </View>
          <Text style={GlobalStyles.title}>Login Navigation</Text>
          <Text style={GlobalStyles.subtitle}>
            {currentUser
              ? `Sesión activa de ${currentUser.name}.`
              : 'Login y registro simulados en memoria, listos para probar.'}
          </Text>

          {currentUser ? (
            <View style={GlobalStyles.infoCard}>
              <View style={GlobalStyles.infoRow}>
                <Text style={GlobalStyles.infoLabel}>Usuario</Text>
                <Text style={GlobalStyles.infoValue}>{currentUser.name}</Text>
              </View>
              <View style={GlobalStyles.infoRow}>
                <Text style={GlobalStyles.infoLabel}>Correo</Text>
                <Text style={GlobalStyles.infoValue}>{currentUser.email}</Text>
              </View>
              <View style={GlobalStyles.infoRow}>
                <Text style={GlobalStyles.infoLabel}>Usuarios en memoria</Text>
                <Text style={GlobalStyles.infoValue}>{users.length}</Text>
              </View>
              <Button label="Cerrar sesión" onPress={logout} />
            </View>
          ) : (
            <>
              <Button
                label="Iniciar sesión"
                onPress={() => navigation.navigate('Login')}
              />
              <Button
                label="Crear cuenta"
                variant="secondary"
                onPress={() => navigation.navigate('Register')}
              />
            </>
          )}
        </View>

        <View style={GlobalStyles.footerCard}>
          <Text style={GlobalStyles.footerTitle}>Flujo simulado</Text>
          <Text style={GlobalStyles.helperText}>
            Puedes registrar un usuario nuevo y usarlo inmediatamente en la
            misma ejecución de la app.
          </Text>
        </View>
      </View>
    </View>
  );
};

export default HomeScreen;
