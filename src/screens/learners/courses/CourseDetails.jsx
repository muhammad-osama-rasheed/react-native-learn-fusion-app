import {Image, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React, {useEffect, useState} from 'react';
import {BG_COLOR, TEXT_COLOR, THEME_COLOR, WHITE} from '../../../utils/colors';
import {useIsFocused, useNavigation, useRoute} from '@react-navigation/native';
import firestore from '@react-native-firebase/firestore';
import {
  moderateScale,
  moderateVerticalScale,
  scale,
  verticalScale,
} from 'react-native-size-matters';
import {FlatList, ScrollView} from 'react-native-gesture-handler';
import ChapterItem from '../../tutor/courses/ChapterItem';
import BorderButton from '../../../Components/BorderButton';
import BgButton from '../../../Components/BgButton';
import ReviewModal from '../../../Components/ReviewModal';
import AsyncStorage from '@react-native-async-storage/async-storage';
import DeleteModal from '../../../Components/DeleteModal';
import Toast from 'react-native-toast-message';

const CourseDetails = ({data}) => {
  const [course, setCourse] = useState('');
  const [chapters, setChapters] = useState([]);
  const [review, setReview] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [userId, setUserId] = useState('');
  const [selectedItem, setSelectedItem] = useState('');
  const [showConfirmationModal, setShowConfirmationModal] = useState(false);
  const route = useRoute();
  const navigation = useNavigation();

  const isFocused = useIsFocused();

  useEffect(() => {
    getCourseDetails();
    getChapters();
    getReviews();
  }, [isFocused]);

  const getCourseDetails = async () => {
    const res = await firestore()
      .collection('courses')
      .doc(route.params.data.id)
      .get();

    setCourse(res.data());
  };

  const getChapters = async () => {
    const res = await firestore().collection('chapters').get();

    let temp = [];
    res.docs.forEach(doc => {
      if (doc.data().courseId == route.params.data.id) {
        temp.push({chapterId: doc.id, ...doc.data()});
      }
    });
    setChapters(temp);
  };

  const getReviews = async () => {
    const id = await AsyncStorage.getItem('USERID');
    setUserId(id);
    const res = await firestore()
      .collection('reviews')
      .orderBy('time', 'desc')
      .limit(4)
      .get();

    let temp = [];
    res.docs.forEach(doc => {
      if (doc.data().courseId == route.params.data.id) {
        temp.push({reviewId: doc.id, ...doc.data()});
      }
    });
    setReview(temp);
    console.log('p', route.params.profile);
  };

  const deleteReview = async () => {
    try {
      await firestore()
        .collection('reviews')
        .doc(selectedItem.reviewId)
        .delete();
      getReviews();

      Toast.show({
        type: 'info',
        text1: 'Deleted!',
        text2: 'Your Review Deleted Successfully!',
      });
    } catch (error) {
      console.error('Error: ', error.message);
      Toast.show({
        type: 'error',
        text1: 'Error',
        text2: 'Failed to delete a Review',
      });
    }
  };

  return (
    <View style={styles.container}>
      <ScrollView>
        {course && (
          <Image style={styles.banner} source={{uri: course.banner}} />
        )}
        {course && (
          <Text numberOfLines={1} ellipsizeMode="tail" style={styles.titleText}>
            {course.title}
          </Text>
        )}
        {course && (
          <Text
            numberOfLines={2}
            ellipsizeMode="tail"
            style={styles.descriptionText}>
            {course.description}
          </Text>
        )}
        <View style={styles.btns}>
          <TouchableOpacity style={styles.buyCoursebtn}>
            <Text style={styles.btnText}>Buy Now</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.buyCoursebtn}
            onPress={() => setShowModal(true)}>
            <Text style={styles.btnText}>Post Reviews</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.seperator}></View>
        <Text style={styles.titleText}>Chapters</Text>
        {chapters.map((item, index) => (
          <ChapterItem key={index} item={item} index={index} />
        ))}

        <Text style={styles.titleText}>Reviews</Text>

        {review &&
          review.map((item, index) => {
            return (
              <View key={index} style={styles.reviewItemView}>
                <View style={{flexDirection: 'row', alignItems: 'center'}}>
                  {review && item.postedBy.gender == 'Male' ? (
                    <Image
                      style={styles.image}
                      source={
                        review && item.postedBy.profile
                          ? {uri: item.postedBy.profile}
                          : require('../../../images/man.png')
                      }
                    />
                  ) : (
                    <Image
                      style={styles.image}
                      source={
                        review && item.postedBy.profile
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
                    <TouchableOpacity
                      style={styles.deleteImageBtn}
                      onPress={() => {
                        setSelectedItem(item);
                        setShowConfirmationModal(true);
                      }}>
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
            );
          })}

        <View style={{marginBottom: verticalScale(100)}}>
          <BorderButton
            title={'See all Reviews'}
            color={THEME_COLOR}
            onClick={() =>
              navigation.navigate('ReviewItem', {
                courseId: route.params.data.id,
                title: course.title,
              })
            }
          />
        </View>

        <ReviewModal
          showModal={showModal}
          setShowModal={setShowModal}
          courseData={course}
          courseId={route.params.data.id}
          getReviews={getReviews}
          profile={route.params.profile}
        />

        <DeleteModal
          showConfirmationModal={showConfirmationModal}
          setShowConfirmationModal={setShowConfirmationModal}
          deleteReview={deleteReview}
          title={'Review'}
        />
      </ScrollView>
    </View>
  );
};

export default CourseDetails;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: BG_COLOR,
  },
  banner: {
    width: '100%',
    height: verticalScale(200),
    borderBottomLeftRadius: moderateScale(8),
    borderBottomRightRadius: moderateScale(8),
  },
  titleText: {
    color: TEXT_COLOR,
    fontSize: moderateScale(18),
    width: '90%',
    alignSelf: 'center',
    marginTop: moderateVerticalScale(20),
    fontWeight: '600',
    opacity: 0.8,
  },
  descriptionText: {
    color: TEXT_COLOR,
    fontSize: moderateScale(16),
    width: '90%',
    alignSelf: 'center',
    marginTop: moderateVerticalScale(5),
    fontWeight: '600',
    opacity: 0.5,
  },
  seperator: {
    width: '90%',
    alignSelf: 'center',
    height: 0.5,
    backgroundColor: '#9e9e9e',
    marginTop: moderateVerticalScale(20),
  },
  btns: {
    width: '90%',
    alignSelf: 'center',
    flexDirection: 'row',
    marginTop: moderateVerticalScale(20),
    justifyContent: 'space-evenly',
  },
  buyCoursebtn: {
    width: '45%',
    height: verticalScale(50),
    backgroundColor: THEME_COLOR,
    borderRadius: moderateScale(8),
    justifyContent: 'center',
    alignItems: 'center',
  },
  btnText: {
    color: WHITE,
    fontSize: moderateScale(16),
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
});
