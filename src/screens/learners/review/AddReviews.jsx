import {StyleSheet, Text, View} from 'react-native';
import React, {useState} from 'react';
import {BG_COLOR} from '../../../utils/colors';
import {Rating, AirbnbRating} from 'react-native-ratings';
import {moderateVerticalScale} from 'react-native-size-matters';
import CustomInput from '../../../Components/CustomInput';
import BgButton from '../../../Components/BgButton';
import firestore from '@react-native-firebase/firestore';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {useNavigation, useRoute} from '@react-navigation/native';

const AddReviews = () => {
  const [ratings, setRatings] = useState('');
  const [review, setReview] = useState('');

  const navigation = useNavigation();
  const route = useRoute();

  const ratingCompleted = rating => {
    console.log('Rating is: ' + rating);
    setRatings(rating);
  };

  const submitReview = async () => {
    const name = await AsyncStorage.getItem('NAME');
    const userId = await AsyncStorage.getItem('USERID');

    await firestore()
      .collection('reviews')
      .add({
        postedBy: {
          name: name,
          userId: userId,
        },
        review: review,
        rating: ratings,
        courseId: route.params.courseId,
      });
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <View style={styles.ratingView}>
        <Rating
          showRating
          onFinishRating={ratingCompleted}
          style={{paddingVertical: 10}}
          startingValue={0}
          ratingCount={5}
          minValue={0}
        />
      </View>
      <CustomInput
        placeholder={'Type your Review here...'}
        onChangeText={txt => setReview(txt)}
      />
      <BgButton onClick={submitReview} title={'Submit Review'} />
    </View>
  );
};

export default AddReviews;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: BG_COLOR,
  },
  ratingView: {
    marginTop: moderateVerticalScale(30),
  },
});
