import { Text, TextInput, TextInputProps, View } from 'react-native';
import GlobalStyles from '../theme/GlobalStyles';

interface Props extends TextInputProps {
  label: string;
}

const FormInput = ({ label, ...inputProps }: Props) => {
  return (
    <View style={GlobalStyles.field}>
      <Text style={GlobalStyles.label}>{label}</Text>
      <TextInput
        {...inputProps}
        placeholderTextColor="#94a3b8"
        style={GlobalStyles.input}
      />
    </View>
  );
};

export default FormInput;
