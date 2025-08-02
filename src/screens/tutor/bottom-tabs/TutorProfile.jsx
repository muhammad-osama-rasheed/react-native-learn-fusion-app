import {Image, StyleSheet, Text, View} from 'react-native';
import React, {useEffect, useState} from 'react';
import {BG_COLOR, TEXT_COLOR, THEME_COLOR, WHITE} from '../../../utils/colors';
import {
  moderateScale,
  moderateVerticalScale,
  scale,
  verticalScale,
} from 'react-native-size-matters';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {useIsFocused, useNavigation} from '@react-navigation/native';
import firestore from '@react-native-firebase/firestore';
import auth from '@react-native-firebase/auth';
import Toast from 'react-native-toast-message';
import BgButton from '../../../Components/BgButton';

const TutorProfile = () => {
  const isFocused = useIsFocused();
  const [userData, setUserData] = useState('');

  const navigation = useNavigation();

  useEffect(() => {
    getUserData();
  }, [isFocused]);

  const getUserData = async () => {
    const userId = await AsyncStorage.getItem('USERID');
    console.log(userId);

    const user = await firestore().collection('Users').doc(userId).get();

    const userDetails = user.data();

    if (userDetails) {
      setUserData({userDetails, id: userId});
    } else {
      console.log('Error');
    }
  };

  const handleLogout = async () => {
    try {
      await AsyncStorage.removeItem('USERID');
      await AsyncStorage.removeItem('NAME');
      await AsyncStorage.removeItem('EMAIL');
      await AsyncStorage.removeItem('ROLE');
      await AsyncStorage.removeItem('MOBILENUMBER');

      await auth().signOut();

      navigation.navigate('Login');

      Toast.show({
        type: 'success',
        text1: 'Success',
        text2: 'Logout Successfully',
      });
    } catch (error) {
      Toast.show({
        type: 'error',
        text1: 'Error',
        text2: 'Failed to Logout.',
      });
    }
  };

  return (
    <View style={styles.container}>
      <Image
        style={styles.profileImage}
        source={require('../../../images/user.png')}
      />
      {userData ? (
        <>
          <Text style={styles.userDetailsText}>
            Role: {userData.userDetails.role}
          </Text>
          <Text style={styles.userDetailsText}>
            Name: {userData.userDetails.name}
          </Text>
          <Text style={styles.userDetailsText}>
            Email: {userData.userDetails.email}
          </Text>
          <Text style={styles.userDetailsText}>
            Mobile Number: {userData.userDetails.mobileNumber}
          </Text>
        </>
      ) : (
        <Text>'No User Logged in.'</Text>
      )}

      <BgButton title={'Logout'} color={WHITE} onClick={() => handleLogout()} />
    </View>
  );
};

export default TutorProfile;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: BG_COLOR,
  },
  profileImage: {
    width: scale(80),
    height: scale(80),
    alignSelf: 'center',
    marginTop: moderateVerticalScale(20),
    marginBottom: moderateVerticalScale(40),
    tintColor: THEME_COLOR,
  },

  userDetailsText: {
    fontSize: moderateScale(20),
    color: TEXT_COLOR,
    opacity: 0.8,
    alignSelf: 'center',
    marginBottom: moderateVerticalScale(10),
  },
});
