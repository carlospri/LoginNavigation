import { Pressable, Text } from 'react-native';
import GlobalStyles from '../theme/GlobalStyles';

interface Props {
  onPress: () => void;
  label: string;
  variant?: 'primary' | 'secondary';
}

const Button = ({ onPress, label, variant = 'primary' }: Props) => {
  const buttonStyle =
    variant === 'secondary'
      ? GlobalStyles.secondaryButton
      : GlobalStyles.primaryButton;
  const textStyle =
    variant === 'secondary'
      ? GlobalStyles.secondaryButtonText
      : GlobalStyles.buttonText;

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        GlobalStyles.buttonBase,
        buttonStyle,
        pressed && { opacity: 0.88 },
      ]}
    >
      <Text style={textStyle}>{label}</Text>
    </Pressable>
  );
};

export default Button;
