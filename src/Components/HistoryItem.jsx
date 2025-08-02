import {StyleSheet, Text, View} from 'react-native';
import React from 'react';
import {
  moderateScale,
  moderateVerticalScale,
  verticalScale,
} from 'react-native-size-matters';
import {TEXT_COLOR, THEME_COLOR, WHITE} from '../utils/colors';

const HistoryItem = ({item, index, data}) => {
  return (
    <View
      style={[
        styles.container,
        {
          marginBottom:
            data.length - 1 == index
              ? moderateVerticalScale(50)
              : moderateVerticalScale(5),
        },
      ]}>
      <Text style={styles.courseDetailHeading}>Course Details:</Text>
      <Text style={styles.courseDetail}>Course Name: React Native</Text>
      <Text style={styles.courseDetail}>Course Price: Rs. 4999</Text>

      <Text style={styles.userDetailHeading}>Purchased By:</Text>
      <Text style={styles.userDetail}>Name: Muhammad Umair</Text>
      <Text style={styles.userDetail}>Email: umair@gmail.com</Text>
      <Text style={styles.userDetail}>Date: 16 August 2024</Text>
    </View>
  );
};

export default HistoryItem;

const styles = StyleSheet.create({
  container: {
    width: '90%',
    // height: verticalScale(160),
    backgroundColor: WHITE,
    alignSelf: 'center',
    marginTop: moderateScale(20),
    borderRadius: moderateScale(8),
    elevation: 5,
    shadowColor: THEME_COLOR,
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    padding: moderateScale(10),
  },
  courseDetailHeading: {
    fontSize: moderateScale(16),
    fontWeight: '600',
    color: TEXT_COLOR,
    marginBottom: moderateVerticalScale(5),
  },
  courseDetail: {
    color: 'grey',
    fontSize: moderateScale(14),
    fontWeight: '500',
  },
  userDetailHeading: {
    fontSize: moderateScale(16),
    fontWeight: '600',
    color: TEXT_COLOR,
    marginTop: moderateVerticalScale(10),
    marginBottom: moderateVerticalScale(5),
  },
  userDetail: {
    color: 'grey',
    fontSize: moderateScale(14),
    fontWeight: '500',
  },
});
