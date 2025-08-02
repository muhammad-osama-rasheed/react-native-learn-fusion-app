import {
  ActivityIndicator,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import {BG_COLOR, TEXT_COLOR, THEME_COLOR} from '../../../utils/colors';
import {
  moderateScale,
  moderateVerticalScale,
  scale,
} from 'react-native-size-matters';

import firestore from '@react-native-firebase/firestore';
import {useIsFocused, useRoute} from '@react-navigation/native';

import {FlatList} from 'react-native-gesture-handler';
import AsyncStorage from '@react-native-async-storage/async-storage';

const ReviewItem = () => {
  const [reviews, setReviews] = useState('');
  const [loading, setLoading] = useState(false);
  const [userId, setUserId] = useState('');

  const isFoucused = useIsFocused();
  const route = useRoute();

  useEffect(() => {
    getReviews();
  }, [isFoucused]);

  const getReviews = async () => {
    try {
      setLoading(true);
      const id = await AsyncStorage.getItem('USERID');
      setUserId(id);
      const res = await firestore()
        .collection('reviews')
        .where('courseId', '==', route.params.courseId)
        .get();

      const allReviews = res.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
      }));

      setReviews(allReviews);
      setLoading(false);
    } catch (error) {
      setLoading(false);
      console.log('Error' + error.message);
    }
  };

  return (
    <View style={styles.container}>
      {loading && (
        <ActivityIndicator
          style={styles.loader}
          color={THEME_COLOR}
          size={'large'}
        />
      )}

      <Text numberOfLines={1} ellipsizeMode="tail" style={styles.titleText}>
        Course: <Text style={{color: THEME_COLOR}}>{route.params.title}</Text>
      </Text>

      <FlatList
        data={reviews}
        renderItem={({item, index}) => {
          return (
            <>
              <View key={index} style={styles.reviewItemView}>
                <View style={{flexDirection: 'row', alignItems: 'center'}}>
                  {reviews && item.postedBy.gender == 'Male' ? (
                    <Image
                      style={styles.image}
                      source={
                        reviews && item.postedBy.profile
                          ? {uri: item.postedBy.profile}
                          : require('../../../images/man.png')
                      }
                    />
                  ) : (
                    <Image
                      style={styles.image}
                      source={
                        reviews && item.postedBy.profile
                          ? {uri: item.postedBy.profile}
                          : require('../../../images/girl.png')
                      }
                    />
                  )}
                  <View>
                    <Text style={styles.nameText}>{item.postedBy.name}</Text>
                    <View style={{flexDirection: 'row', alignItems: 'center'}}>
                      <Text style={styles.ratingText}>{item.rating}/5</Text>
                      <Image
                        style={styles.star}
                        source={require('../../../images/star.png')}
                      />
                    </View>
                  </View>

                  {userId === item.postedBy.userId ? (
                    <TouchableOpacity style={styles.deleteImageBtn}>
                      <Image
                        style={styles.deleteImage}
                        source={require('../../../images/delete.png')}
                      />
                    </TouchableOpacity>
                  ) : (
                    ''
                  )}
                </View>

                <Text style={styles.reviewText}>{item.review}</Text>
              </View>
              <View
                style={{
                  marginBottom:
                    reviews.length - 1 == index
                      ? moderateVerticalScale(50)
                      : moderateScale(5),
                }}></View>
            </>
          );
        }}
      />
    </View>
  );
};

export default ReviewItem;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: BG_COLOR,
  },
  reviewItemView: {
    width: '90%',
    alignSelf: 'center',
    backgroundColor: BG_COLOR,
    elevation: 5,
    marginTop: moderateVerticalScale(10),
    borderRadius: moderateScale(8),
    paddingBottom: moderateVerticalScale(15),
  },
  image: {
    width: scale(40),
    height: scale(40),
    borderRadius: moderateScale(50),
    margin: moderateScale(10),
  },
  deleteImageBtn: {
    position: 'absolute',
    top: 20,
    right: 20,
  },
  deleteImage: {
    width: scale(25),
    height: scale(25),
  },
  nameText: {
    color: TEXT_COLOR,
    fontSize: moderateScale(14),
  },
  ratingText: {
    color: TEXT_COLOR,
    fontSize: moderateScale(12),
    marginRight: moderateScale(5),
  },
  star: {
    width: scale(14),
    height: scale(14),
  },
  reviewText: {
    width: '90%',
    alignSelf: 'center',
    color: TEXT_COLOR,
    fontSize: moderateScale(13),
    opacity: 0.8,
  },
  noCommentsView: {
    width: '90%',
    height: '80%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  noCommentsImage: {
    width: scale(50),
    height: scale(50),
  },
  loader: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.3)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1,
  },
  titleText: {
    width: '90%',
    alignSelf: 'center',
    fontSize: moderateScale(17),
    margin: moderateScale(10),
    color: TEXT_COLOR,
    opacity: 0.7,
    fontWeight: '600',
  },
});
