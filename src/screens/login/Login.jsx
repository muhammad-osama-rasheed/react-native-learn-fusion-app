import {Keyboard, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React, {useEffect, useState} from 'react';
import {BG_COLOR, TEXT_COLOR, THEME_COLOR, WHITE} from '../../utils/colors';
import {moderateScale, moderateVerticalScale} from 'react-native-size-matters';
import CustomInput from '../../Components/CustomInput';
import BgButton from '../../Components/BgButton';
import {useNavigation, useRoute} from '@react-navigation/native';
import {ScrollView} from 'react-native-gesture-handler';
import Feather from 'react-native-vector-icons/Feather';
import auth from '@react-native-firebase/auth';
import firestore from '@react-native-firebase/firestore';
import Toast from 'react-native-toast-message';
import AsyncStorage from '@react-native-async-storage/async-storage';

const Login = () => {
  const [secureEntry, setSecureEntry] = useState(true);
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const route = useRoute();

  const navigation = useNavigation();

  const handleLogin = async () => {
    Keyboard.dismiss();
    setLoading(true);
    try {
      if (email == '' || password == '') {
        Toast.show({
          type: 'error',
          text1: 'Error',
          text2: 'Email and password are required.',
        });
        setLoading(false);
        return;
      }

      await auth().signInWithEmailAndPassword(email, password);
      console.log('User Log in Successfully!');
      Toast.show({
        type: 'success',
        text1: 'Welcome',
        text2: 'Login successfully!',
      });
      await saveData();

      setEmail('');
      setPassword('');

      setLoading(false);
      if (route.params.screen == 'tutor') {
        navigation.navigate('TutorHome');
      } else if (route.params.screen == 'learner') {
        navigation.navigate('LearnerHome');
      } else {
        Toast.show({
          type: 'error',
          text1: 'Error',
          text2: 'Invalid! User type.',
        });
      }
    } catch (error) {
      setEmail('');
      setPassword('');
      setLoading(false);
      // console.error('error: ', error.message);
      console.log('error: ', error.message);
      if (error.code === 'auth/invalid-credential') {
        Toast.show({
          type: 'error',
          text1: 'Error',
          text2: 'Please Enter correct email or password',
        });
      } else if (error.code == 'auth/invalid-email') {
        Toast.show({
          type: 'error',
          text1: 'Error',
          text2: 'The email address is badly formatted.',
        });
      }
    }
  };

  const saveData = async () => {
    try {
      const currentUser = await auth().currentUser;

      if (currentUser) {
        const user = await firestore()
          .collection('Users')
          .doc(currentUser.uid)
          .get();

        const userDetails = user.data();

        if (userDetails) {
          console.log('LOGGED IN USER: ', userDetails);
          await AsyncStorage.setItem('USERID', currentUser.uid);
          await AsyncStorage.setItem('NAME', userDetails.name);
          await AsyncStorage.setItem('ROLE', userDetails.role);
          await AsyncStorage.setItem('EMAIL', userDetails.email);
          await AsyncStorage.setItem('GENDER', userDetails.gender);
          await AsyncStorage.setItem('MOBILENUMBER', userDetails.mobileNumber);
        } else {
          console.log('No user details found.');
        }
      } else {
        console.log('No user is currently logged in.');
      }
    } catch (error) {
      console.log('Error: ', error.message);
    }
  };

  return (
    <View style={styles.container}>
      <ScrollView>
        <Text style={styles.headingText}>Hey,</Text>
        <Text style={styles.headingText}>Welcome</Text>
        <Text style={styles.headingBackText}>Back</Text>

        <CustomInput
          value={email}
          onChangeText={text => setEmail(text)}
          placeholder={'Enter your email'}
        />
        <View>
          <CustomInput
            placeholder={'Enter your Password'}
            keyboardType={'numeric'}
            secureTextEntry={secureEntry}
            value={password}
            onChangeText={text => setPassword(text)}
          />
          <TouchableOpacity
            activeOpacity={0.7}
            style={styles.eyeIcon}
            // onPress={() => setSecureEntry(!secureEntry)}
            onPressIn={() => setSecureEntry(false)}
            onPressOut={() => setSecureEntry(true)}>
            <Feather
              name={secureEntry ? 'eye' : 'eye-off'}
              size={22}
              color={THEME_COLOR}
            />
          </TouchableOpacity>
        </View>
        <View style={styles.btnGap}>
          <BgButton
            title={'Login'}
            color={WHITE}
            onClick={
              handleLogin
              // if (route.params.screen == 'tutor') {
              //   navigation.navigate('TutorHome');
              // } else if (route.params.screen == 'learner') {
              //   navigation.navigate('LearnerHome');
              // }
            }
          />
        </View>
        <View style={styles.footerContainer}>
          <Text style={styles.footerText}>
            Don't have an account?{' '}
            <Text
              onPress={() =>
                navigation.navigate('Signup', {
                  screen: route.params.screen,
                })
              }
              style={{color: THEME_COLOR}}>
              Signup
            </Text>
          </Text>
        </View>
      </ScrollView>
    </View>
  );
};

export default Login;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: BG_COLOR,
  },
  headingText: {
    color: TEXT_COLOR,
    fontSize: moderateScale(25),
    fontWeight: '600',
    opacity: 0.8,
    marginLeft: moderateScale(20),
    marginTop: moderateScale(5),
  },
  headingBackText: {
    color: TEXT_COLOR,
    fontSize: moderateScale(25),
    fontWeight: '600',
    opacity: 0.8,
    marginLeft: moderateScale(20),
    marginTop: moderateScale(5),
    marginBottom: moderateVerticalScale(40),
  },

  loginHeading: {
    color: TEXT_COLOR,
    fontSize: moderateScale(22),
    fontWeight: '600',
    opacity: 0.8,
    marginLeft: moderateScale(20),
    marginTop: moderateScale(5),
    marginBottom: moderateVerticalScale(1),
  },

  eyeIcon: {
    position: 'absolute',
    left: moderateScale(310),
    top: moderateVerticalScale(35),
  },
  btnGap: {
    marginTop: moderateVerticalScale(20),
  },
  footerContainer: {
    width: '90%',
    alignSelf: 'center',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: moderateVerticalScale(25),
  },
  footerText: {
    fontSize: moderateScale(18),
  },
});
