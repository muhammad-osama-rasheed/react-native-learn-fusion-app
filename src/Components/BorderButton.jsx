import {View, Text, TouchableOpacity, StyleSheet} from 'react-native';
import React from 'react';
import {
  moderateScale,
  moderateVerticalScale,
  verticalScale,
} from 'react-native-size-matters';
import {TEXT_COLOR, THEME_COLOR, WHITE} from '../utils/colors';

const BorderButton = ({bg, title, onClick, color}) => {
  return (
    <TouchableOpacity
      style={[styles.btn, {borderColor: bg ? bg : THEME_COLOR}]}
      onPress={onClick}>
      <Text style={[styles.title, {color: color ? color : TEXT_COLOR}]}>
        {title}
      </Text>
    </TouchableOpacity>
  );
};

export default BorderButton;

const styles = StyleSheet.create({
  btn: {
    width: '90%',
    height: verticalScale(50),
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    marginTop: moderateVerticalScale(30),
    borderRadius: moderateScale(10),
    borderWidth: 2,
    backgroundColor: WHITE,
  },
  title: {
    fontSize: moderateScale(16),
    fontWeight: '600',
  },
});
