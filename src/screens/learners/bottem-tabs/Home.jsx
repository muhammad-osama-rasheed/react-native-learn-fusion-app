import {Image, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React, {useEffect, useState} from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {BG_COLOR, TEXT_COLOR, THEME_COLOR} from '../../../utils/colors';
import {moderateScale, scale, verticalScale} from 'react-native-size-matters';
import {useIsFocused, useNavigation} from '@react-navigation/native';
import firestore from '@react-native-firebase/firestore';
import auth from '@react-native-firebase/auth';
import {FlatList} from 'react-native-gesture-handler';
import CourseCard1 from '../../../Components/CourseCard1';
import CourseCard2 from '../../../Components/CourseCard2';

const Home = () => {
  const [name, setName] = useState('');
  const [gender, setGender] = useState('');
  const [profile, setProfile] = useState('');
  const [courses, setCourses] = useState('');
  const [favCourses, setFavCourses] = useState([]);

  const navigation = useNavigation();

  const isFocused = useIsFocused();

  const fetchDetails = async () => {
    const name = await AsyncStorage.getItem('NAME');
    const gender = await AsyncStorage.getItem('GENDER');

    if (gender) {
      const formattedGender = gender.toLowerCase();
      setGender(formattedGender);
    } else {
      setGender('');
    }

    if (name) {
      const firstName = name.split(' ')[0];
      setName(firstName.charAt(0).toUpperCase() + firstName.slice(1));
    } else {
      setName('');
    }
  };

  const fetchProfileImage = async () => {
    const current = await auth().currentUser;
    const data = await firestore()
      .collection('profile')
      .where('userId', '==', current.uid)
      .get();

    const profileData = data.docs.map(doc => doc.data());
    setProfile(profileData[0]);
  };

  useEffect(() => {
    fetchDetails();
    getCourses();
    getFav();
  }, [isFocused]);

  const getCourses = async () => {
    const res = await firestore().collection('courses').get();

    const courseData = await res.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
    }));

    setCourses(courseData);
  };

  const getFav = async () => {
    const userId = await AsyncStorage.getItem('USERID');
    const userDoc = await firestore().collection('Users').doc(userId).get();
    const userData = userDoc.data();
    const userDetails =
      userData && userData.favCourses ? userData.favCourses : [];
    setFavCourses(userDetails);
  };

  const checkFav = courseId => {
    let isFav = false;
    favCourses.map(item => {
      if (item.id == courseId) {
        isFav = true;
      }
    });
    return isFav;
  };

  const updateFavCourse = async (status, item) => {
    const userId = await AsyncStorage.getItem('USERID');

    let favs = [];
    if (status) {
      favs = favCourses.filter(x => x.id != item.id);
    } else {
      favs = favCourses;
      favs.push(item);
    }

    await firestore().collection('Users').doc(userId).update({
      favCourses: favs,
    });
    getCourses();
    getFav();
  };

  useEffect(() => {
    fetchProfileImage();
  }, [isFocused]);

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.welcomeView}
        onPress={() => navigation.navigate('Profile')}>
        {gender == 'female' ? (
          <Image
            style={styles.welcomeImage}
            source={
              profile && profile.profile
                ? {uri: profile.profile}
                : require('../../../images/woman.png')
            }
          />
        ) : (
          <Image
            style={styles.welcomeImage}
            resizeMode="contain"
            source={
              profile && profile.profile
                ? {uri: profile.profile}
                : require('../../../images/boy.png')
            }
          />
        )}
        <Text style={styles.nameText}>
          Welcome, <Text style={{color: THEME_COLOR}}>{name}</Text>
        </Text>
        <Image
          style={styles.welcomeWavingHand}
          source={require('../../../images/wavinghand.png')}
        />
      </TouchableOpacity>

      <View>
        <Text style={styles.heading}>Trending Courses</Text>

        <FlatList
          horizontal
          showsHorizontalScrollIndicator={false}
          data={courses}
          renderItem={({item, index}) => {
            return (
              <CourseCard1
                onFavClick={() => {
                  updateFavCourse(checkFav(item.id), item);
                }}
                isFav={checkFav(item.id)}
                item={item}
                index={index}
                profile={profile ? profile.profile : ''}
              />
            );
          }}
        />
      </View>

      <View>
        <Text style={styles.heading}>Latest Courses</Text>

        <FlatList
          data={courses}
          renderItem={({item, index}) => {
            return <CourseCard2 item={item} index={index} data={courses} />;
          }}
          // contentContainerStyle={{paddingBottom: moderateScale(60)}}
        />
      </View>
    </View>
  );
};

export default Home;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: BG_COLOR,
  },
  nameText: {
    color: TEXT_COLOR,
    fontSize: moderateScale(20),
    opacity: 0.8,
    marginTop: moderateScale(2),
    marginLeft: moderateScale(5),
    marginRight: moderateScale(5),
  },
  welcomeView: {
    flexDirection: 'row',
    margin: moderateScale(15),
  },
  welcomeImage: {
    width: scale(30),
    height: scale(30),
    borderRadius: moderateScale(20),
  },
  welcomeWavingHand: {
    width: scale(25),
    height: scale(25),
    tintColor: '#FFD700',
  },
  heading: {
    fontSize: moderateScale(18),
    color: TEXT_COLOR,
    opacity: 0.8,
    margin: moderateScale(10),
  },
});
