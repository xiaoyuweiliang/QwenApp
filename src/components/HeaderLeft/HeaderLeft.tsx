import React from 'react';
import {TouchableOpacity} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {StackNavigationProp} from '@react-navigation/stack';

import {styles} from './styles';
import {MenuIcon} from '../../assets/icons';
import {useTheme} from '../../hooks';
import {ROUTES} from '../../utils/navigationConstants';

export const HeaderLeft: React.FC = () => {
  const theme = useTheme();
  const navigation = useNavigation<StackNavigationProp<any>>();

  return (
    <TouchableOpacity
      style={[styles.menuIcon]}
      testID="menu-button"
      accessibilityLabel="打开模型"
      onPress={() => navigation.navigate(ROUTES.MODELS)}>
      <MenuIcon stroke={theme.colors.primary} />
    </TouchableOpacity>
  );
};
