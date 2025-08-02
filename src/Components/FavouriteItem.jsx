import {Image, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React from 'react';
import {
  moderateScale,
  moderateVerticalScale,
  scale,
} from 'react-native-size-matters';
import {BG_COLOR, TEXT_COLOR, THEME_COLOR} from '../utils/colors';

const FavouriteItem = ({item, index, data, onFavClick}) => {
  return (
    <View
      style={[
        styles.cardView,
        {
          marginBottom:
            data.length - 1 == index
              ? moderateVerticalScale(450)
              : moderateVerticalScale(5),
        },
      ]}>
      <Image style={styles.banner} source={{uri: item.banner}} />

      <View style={{flex: 1}}>
        <Text numberOfLines={1} ellipsizeMode="tail" style={styles.titleText}>
          {item.title}
        </Text>
        <Text style={styles.priceText}>
          PKR <Text style={{color: THEME_COLOR}}>{item.price}</Text>
        </Text>
      </View>
      <TouchableOpacity style={styles.favView} onPress={() => onFavClick()}>
        <Image
          style={styles.heartImage}
          source={require('../images/redHeart.png')}
        />
      </TouchableOpacity>
    </View>
  );
};

export default FavouriteItem;

const styles = StyleSheet.create({
  cardView: {
    width: '90%',
    height: scale(90),
    backgroundColor: BG_COLOR,
    elevation: 5,
    margin: moderateScale(10),
    borderRadius: moderateScale(8),
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    paddingRight: moderateScale(10),
  },
  banner: {
    width: scale(100),
    height: scale(60),
    borderRadius: moderateScale(8),
    marginLeft: moderateScale(10),
  },
  titleText: {
    width: '90%',
    alignSelf: 'center',
    fontSize: moderateScale(15),
    fontWeight: '600',
    color: TEXT_COLOR,
    opacity: 0.7,
    marginTop: moderateVerticalScale(5),
    marginLeft: moderateScale(10),
  },
  priceText: {
    width: '90%',
    alignSelf: 'center',
    fontSize: moderateScale(15),
    fontWeight: '600',
    color: TEXT_COLOR,
    opacity: 0.7,
    marginTop: moderateVerticalScale(5),
    marginLeft: moderateScale(10),
  },
  favView: {
    width: scale(25),
    height: scale(25),
    backgroundColor: BG_COLOR,
    position: 'absolute',
    top: 0,
    left: 0,
    borderRadius: moderateScale(60),
    justifyContent: 'center',
    alignItems: 'center',
  },
  heartImage: {
    width: scale(20),
    height: scale(20),
  },
});
