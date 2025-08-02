import {Image, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React from 'react';
import {
  moderateScale,
  moderateVerticalScale,
  scale,
  verticalScale,
} from 'react-native-size-matters';
import {BG_COLOR, TEXT_COLOR, THEME_COLOR, WHITE} from '../utils/colors';
import {useNavigation} from '@react-navigation/native';
import Entypo from 'react-native-vector-icons/Entypo';

const CourseItem = ({item, index, data, onClickModal}) => {
  const navigation = useNavigation();

  return (
    <TouchableOpacity
      onPress={() =>
        navigation.navigate('CourseView', {
          item: item,
        })
      }
      style={[
        styles.container,
        {
          marginBottom:
            data.length - 1 == index
              ? moderateVerticalScale(90)
              : moderateVerticalScale(5),
        },
      ]}>
      <Image
        // source={require('../images/coursedummy.webp')}
        source={{uri: item.banner}}
        style={styles.courseImage}
      />
      <Text style={styles.courseTitle}>{item.title}</Text>
      <Text style={styles.coursePrice}>
        PKR <Text style={{color: THEME_COLOR}}>{item.price}</Text>
      </Text>
      <Text style={styles.courseDescription}>{item.description}</Text>

      <TouchableOpacity
        style={{
          width: scale(30),
          height: scale(30),
          position: 'absolute',
          top: moderateScale(15),
          right: moderateScale(15),
          backgroundColor: BG_COLOR,
          borderRadius: moderateScale(50),
          justifyContent: 'center',
          alignItems: 'center',
        }}
        onPress={onClickModal}>
        <Entypo name={'dots-three-vertical'} color={'black'} size={22} />
      </TouchableOpacity>
    </TouchableOpacity>
  );
};

export default CourseItem;

const styles = StyleSheet.create({
  container: {
    width: '90%',
    alignSelf: 'center',
    marginTop: moderateScale(20),
    elevation: 5,
    borderRadius: moderateScale(8),
    backgroundColor: WHITE,
    paddingBottom: moderateVerticalScale(10),
  },
  courseImage: {
    width: '100%',
    height: scale(170),
    borderRadius: moderateScale(10),
  },
  courseTitle: {
    color: TEXT_COLOR,
    fontSize: moderateScale(17),
    fontWeight: '700',
    marginTop: moderateScale(15),
    marginRight: moderateScale(10),
    marginLeft: moderateScale(10),
    opacity: 0.8,
  },
  courseDescription: {
    color: '#9e9e9e',
    fontSize: moderateScale(15),
    fontWeight: '500',
    marginTop: moderateScale(8),
    marginRight: moderateScale(10),
    marginLeft: moderateScale(10),
  },
  coursePrice: {
    color: '#9e9e9e',
    fontSize: moderateScale(15),
    fontWeight: '500',
    marginTop: moderateScale(8),
    marginRight: moderateScale(10),
    marginLeft: moderateScale(10),
  },
});
