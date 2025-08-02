import {Image, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React from 'react';
import {
  moderateScale,
  moderateVerticalScale,
  scale,
} from 'react-native-size-matters';
import {BG_COLOR, TEXT_COLOR, THEME_COLOR} from '../utils/colors';
import {useNavigation, useRoute} from '@react-navigation/native';

const CourseCard1 = ({item, profile, onFavClick, isFav}) => {
  const navigation = useNavigation();
  const route = useRoute();
  return (
    <TouchableOpacity
      style={styles.cardView}
      onPress={() =>
        navigation.navigate('CourseDetails', {
          data: item,
          profile: profile,
        })
      }>
      <Image style={styles.banner} source={{uri: item.banner}} />
      <Text numberOfLines={1} ellipsizeMode="tail" style={styles.titleText}>
        {item.title}
      </Text>
      <Text style={styles.priceText}>
        PKR <Text style={{color: THEME_COLOR}}>{item.price}</Text>
      </Text>
      <TouchableOpacity style={styles.favView} onPress={() => onFavClick()}>
        <Image
          style={styles.heartImage}
          source={
            isFav
              ? require('../images/redHeart.png')
              : require('../images/heart.png')
          }
        />
      </TouchableOpacity>
    </TouchableOpacity>
  );
};

export default CourseCard1;

const styles = StyleSheet.create({
  cardView: {
    width: scale(200),
    height: scale(170),
    backgroundColor: BG_COLOR,
    elevation: 5,
    margin: moderateScale(10),
    borderRadius: moderateScale(8),
  },
  banner: {
    width: '100%',
    height: '60%',
    borderRadius: moderateScale(8),
  },
  titleText: {
    width: '90%',
    alignSelf: 'center',
    fontSize: moderateScale(15),
    fontWeight: '600',
    color: TEXT_COLOR,
    opacity: 0.7,
    marginTop: moderateVerticalScale(5),
  },
  priceText: {
    width: '90%',
    alignSelf: 'center',
    fontSize: moderateScale(15),
    fontWeight: '600',
    color: TEXT_COLOR,
    opacity: 0.7,
    marginTop: moderateVerticalScale(5),
  },
  favView: {
    width: scale(25),
    height: scale(25),
    backgroundColor: BG_COLOR,
    position: 'absolute',
    top: 10,
    right: 10,
    borderRadius: moderateScale(60),
    justifyContent: 'center',
    alignItems: 'center',
  },
  heartImage: {
    width: scale(20),
    height: scale(20),
  },
});
