import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Platform, Pressable } from 'react-native';
import { useTheme } from './ThemeContext';
import { Theme } from './ThemeContext';
import { useHaptics } from './HapticsContext';

interface ButtonProps {
  title: string;
  onPress: () => void;
  disabled?: boolean;
  style?: any; // Allow custom styles
  textStyle?: any; // Allow custom text styles
  type?: 'primary' | 'secondary' | 'tertiary';
  size?: 'small' | 'medium' | 'large';
  icon?: React.ReactNode;
  testID?: string;
}

const Button: React.FC<ButtonProps> = ({
  title,
  onPress,
  disabled = false,
  style,
  textStyle,
  type = 'primary',
  size = 'medium',
  icon,
  testID,
}) => {
  const { theme } = useTheme();
  const { hapticFeedback } = useHaptics();

  const handlePress = () => {
    if (!disabled) {
      hapticFeedback();
      onPress();
    }
  };

  const buttonSizes = {
    small: {
      paddingVertical: 6,
      paddingHorizontal: 12,
      fontSize: 14,
    },
    medium: {
      paddingVertical: 10,
      paddingHorizontal: 20,
      fontSize: 16,
    },
    large: {
      paddingVertical: 14,
      paddingHorizontal: 28,
      fontSize: 18,
    },
  };

  const selectedSize = buttonSizes[size];

  const getBackgroundColor = () => {
    if (disabled) {
      return theme.buttonDisabledBackground;
    }

    switch (type) {
      case 'primary':
        return theme.buttonPrimaryBackground;
      case 'secondary':
        return theme.buttonSecondaryBackground;
      case 'tertiary':
        return theme.buttonTertiaryBackground;
      default:
        return theme.buttonPrimaryBackground;
    }
  };

  const getTextColor = () => {
    if (disabled) {
      return theme.buttonDisabledText;
    }

    switch (type) {
      case 'primary':
        return theme.buttonPrimaryText;
      case 'secondary':
        return theme.buttonSecondaryText;
      case 'tertiary':
        return theme.buttonTertiaryText;
      default:
        return theme.buttonPrimaryText;
    }
  };

  const buttonStyle = {
    ...styles.button,
    backgroundColor: getBackgroundColor(),
    opacity: disabled ? 0.5 : 1,
    ...selectedSize,
    ...style,
  };

  const textStyles = {
    ...styles.text,
    color: getTextColor(),
    ...selectedSize,
    ...textStyle,
  };

  return (
    <TouchableOpacity
      style={buttonStyle}
      onPress={handlePress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityLabel={title}
      testID={testID}
    >
      <View style={styles.buttonContent}>
        {icon && <View style={styles.iconContainer}>{icon}</View>}
        <Text style={textStyles}>{title}</Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 3, // for Android shadow
    shadowColor: '#000', // for iOS shadow
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
  },
  text: {
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
  buttonContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconContainer: {
    marginRight: 8,
  },
});

export default Button;