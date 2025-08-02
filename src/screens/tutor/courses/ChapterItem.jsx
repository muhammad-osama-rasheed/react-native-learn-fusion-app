import {Image, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React from 'react';
import {
  moderateScale,
  moderateVerticalScale,
  scale,
} from 'react-native-size-matters';
import {BG_COLOR, TEXT_COLOR, THEME_COLOR} from '../../../utils/colors';
import FontAwesome from 'react-native-vector-icons/FontAwesome';

const ChapterItem = ({item, index, data}) => {
  return (
    <TouchableOpacity
      style={[
        styles.container,
        {
          marginBottom:
            data && data.length - 1 == index
              ? moderateVerticalScale(80)
              : moderateVerticalScale(5),
        },
      ]}
      disabled={item.isLocked ? true : false}>
      <Image
        source={{uri: item.banner}}
        style={[styles.image, {opacity: item.isLocked ? 0.4 : 1}]}
      />
      <View style={{marginLeft: moderateScale(10)}}>
        <Text
          style={[styles.chapterHeading, {opacity: item.isLocked ? 0.4 : 1}]}>
          {item.title}
        </Text>
        <Text style={[styles.textDetails, {opacity: item.isLocked ? 0.5 : 1}]}>
          {item.description}
        </Text>

        <View style={{flexDirection: 'row'}}>
          <Text
            style={[
              styles.textDetails,
              {
                marginTop: moderateVerticalScale(10),
                fontSize: moderateScale(15),
              },
            ]}>
            {item.isLocked ? 'Course is Locked' : 'Course is Unlocked'}
          </Text>
          <FontAwesome
            name={item.isLocked ? 'lock' : 'unlock'}
            size={18}
            color={'#DAA520'}
            style={{
              marginLeft: moderateScale(5),
              marginTop: moderateVerticalScale(12),
            }}
          />
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default ChapterItem;

const styles = StyleSheet.create({
  container: {
    width: '90%',
    alignSelf: 'center',
    backgroundColor: BG_COLOR,
    marginTop: moderateVerticalScale(20),
    flexDirection: 'row',
    borderWidth: 1,
    borderColor: THEME_COLOR,
    borderRadius: moderateScale(8),
    padding: moderateScale(10),
  },
  image: {
    width: scale(100),
    height: scale(60),
    borderRadius: moderateScale(8),
  },
  chapterHeading: {
    fontSize: moderateScale(18),
    marginBottom: moderateVerticalScale(5),
    color: TEXT_COLOR,
    fontWeight: '500',
  },
  textDetails: {
    color: '#6e6e6e',
    fontSize: moderateScale(14),
    flexWrap: 'wrap',
  },
});
