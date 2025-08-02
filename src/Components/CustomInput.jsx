import {StyleSheet, Text, TextInput, View} from 'react-native';
import React, {useState} from 'react';
import {
  moderateScale,
  moderateVerticalScale,
  verticalScale,
} from 'react-native-size-matters';
import {THEME_COLOR} from '../utils/colors';

const CustomInput = ({
  keyboardType,
  onChangeText,
  placeholder,
  value,
  multiline,
  secureTextEntry,
  placeholderTextColor,
}) => {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <View
      style={[
        styles.container,
        {borderColor: isFocused ? THEME_COLOR : '#9e9e9e'},
        {height: multiline ? verticalScale(100) : verticalScale(50)},
      ]}>
      <TextInput
        onChangeText={onChangeText}
        secureTextEntry={secureTextEntry ? secureTextEntry : false}
        placeholder={placeholder ? placeholder : ''}
        value={value}
        style={styles.textInput}
        keyboardType={keyboardType ? keyboardType : 'default'}
        placeholderTextColor={
          placeholderTextColor ? placeholderTextColor : '#999'
        }
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        onSubmitEditing={() => setIsFocused(false)}
      />
    </View>
  );
};

export default CustomInput;

const styles = StyleSheet.create({
  container: {
    width: '90%',
    borderWidth: 1,
    alignSelf: 'center',
    marginTop: moderateVerticalScale(20),
    borderRadius: moderateVerticalScale(8),
    paddingLeft: moderateScale(10),
    paddingRight: moderateScale(10),
  },
  textInput: {
    color: THEME_COLOR,
    fontSize: moderateScale(18),
  },
});
