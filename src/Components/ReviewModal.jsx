import {Image, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React, {useState} from 'react';
import Modal from 'react-native-modal';
import {
  moderateScale,
  moderateVerticalScale,
  scale,
  verticalScale,
} from 'react-native-size-matters';
import {BG_COLOR, TEXT_COLOR, THEME_COLOR, WHITE} from '../utils/colors';
import {Rating} from 'react-native-ratings';
import CustomInput from './CustomInput';
import {ScrollView} from 'react-native-gesture-handler';
import AsyncStorage from '@react-native-async-storage/async-storage';
import firestore from '@react-native-firebase/firestore';
import Toast from 'react-native-toast-message';

const reviewModal = ({
  showModal,
  setShowModal,
  courseData,
  courseId,
  getReviews,
  profile,
}) => {
  const [ratings, setRatings] = useState('');
  const [review, setReview] = useState('');

  const submitReview = async () => {
    try {
      const name = await AsyncStorage.getItem('NAME');
      const userId = await AsyncStorage.getItem('USERID');
      const gender = await AsyncStorage.getItem('GENDER');

      if (ratings == '' || review == '') {
        Toast.show({
          type: 'error',
          text1: 'Submission Failed',
          text2: 'Please fill out all fields before submitting.',
        });
        setShowModal(false);
        return;
      }

      await firestore()
        .collection('reviews')
        .add({
          postedBy: {
            name: name,
            userId: userId,
            gender: gender,
            profile: profile ? profile : null,
          },
          review: review,
          rating: ratings,
          courseId: courseId,
          time: firestore.FieldValue.serverTimestamp(),
        });
      getReviews();
      setShowModal(false);
      Toast.show({
        type: 'success',
        text1: 'Success!',
        text2: 'Your review has been submitted successfully.',
      });
      setRatings(''), setReview('');
    } catch (error) {
      console.error(error);
      Toast.show({
        type: 'error',
        text1: 'Submission Error',
        text2:
          'An error occurred while submitting your review. Please try again later.',
      });
    }
  };

  const ratingCompleted = rating => {
    console.log('Rating is: ' + rating);
    setRatings(rating);
  };
  return (
    <Modal
      style={{margin: 0}}
      isVisible={showModal}
      backdropOpacity={0.3}
      onBackButtonPress={() => setShowModal(false)}
      onBackdropPress={() => setShowModal(false)}>
      <ScrollView style={styles.reviewModalView} keyboardDismissMode="on-drag">
        <View style={styles.reviewModalHeader}>
          <Text style={styles.headingText}>Add your Review</Text>
          <TouchableOpacity onPress={() => setShowModal(false)}>
            <Image
              style={styles.crossImage}
              source={require('../images/cross.png')}
            />
          </TouchableOpacity>
        </View>
        <Text numberOfLines={1} ellipsizeMode="tail" style={styles.titleText}>
          {courseData.title}
        </Text>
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

        <TouchableOpacity
          style={styles.reviewSubmitBtn}
          onPress={() => submitReview()}>
          <Text style={styles.btnText}>Submit</Text>
        </TouchableOpacity>
      </ScrollView>
    </Modal>
  );
};

export default reviewModal;

const styles = StyleSheet.create({
  reviewModalView: {
    width: '100%',
    height: '70%',
    alignSelf: 'center',
    backgroundColor: BG_COLOR,
    position: 'absolute',
    bottom: 0,
    borderRadius: moderateScale(10),
  },
  reviewModalHeader: {
    width: '90%',
    alignSelf: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: moderateVerticalScale(20),
  },
  headingText: {
    fontSize: moderateScale(18),
    color: TEXT_COLOR,
    opacity: 0.8,
  },
  crossImage: {
    width: scale(25),
    height: scale(25),
  },
  titleText: {
    width: '90%',
    alignSelf: 'center',
    fontSize: moderateScale(18),
    color: TEXT_COLOR,
    marginTop: moderateVerticalScale(10),
    opacity: 0.8,
  },
  ratingView: {
    width: '90%',
    alignSelf: 'center',
    marginTop: moderateVerticalScale(20),
  },
  reviewSubmitBtn: {
    width: '60%',
    height: verticalScale(50),
    marginTop: moderateVerticalScale(40),
    backgroundColor: THEME_COLOR,
    borderRadius: moderateScale(8),
    alignSelf: 'center',
    marginBottom: moderateVerticalScale(20),
    alignItems: 'center',
    justifyContent: 'center',
  },
  btnText: {
    color: WHITE,
    fontSize: moderateScale(16),
  },
});
