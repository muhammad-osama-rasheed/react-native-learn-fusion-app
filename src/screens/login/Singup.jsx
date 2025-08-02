import {
  ActivityIndicator,
  Alert,
  Keyboard,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useState} from 'react';
import {BG_COLOR, TEXT_COLOR, THEME_COLOR, WHITE} from '../../utils/colors';
import {moderateScale, moderateVerticalScale} from 'react-native-size-matters';
import CustomInput from '../../Components/CustomInput';
import Feather from 'react-native-vector-icons/Feather';
import BgButton from '../../Components/BgButton';
import {useNavigation, useRoute} from '@react-navigation/native';
import {ScrollView} from 'react-native-gesture-handler';
import auth from '@react-native-firebase/auth';
import firestore from '@react-native-firebase/firestore';
import Toast from 'react-native-toast-message';

const Signup = () => {
  const [secureEntry, setSecureEntry] = useState(true);
  const [loading, setLoading] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [password, setPassword] = useState('');
  const [gender, setGender] = useState('');

  const navigation = useNavigation();
  const route = useRoute();

  const handleSignup = async () => {
    setLoading(true);
    Keyboard.dismiss();
    try {
      if (name == '' || email == '' || password == '' || mobileNumber == '') {
        Toast.show({
          type: 'error',
          text1: 'Error',
          text2: 'All fields are required!',
        });
        setLoading(false);
        return;
      }

      if (!/\S+@\S+\.\S+/.test(email)) {
        Toast.show({
          type: 'error',
          text1: 'Invalid Email',
          text2: 'Please enter a valid email address.',
          visibilityTime: 3000,
          topOffset: 50,
          text1Style: {
            fontWeight: 900,
            fontSize: moderateScale(16),
            opacity: 0.8,
          },
          text2Style: {color: THEME_COLOR, fontSize: moderateScale(14)},
        });
        setLoading(false);
        return;
      }

      if (mobileNumber.length !== 11) {
        Toast.show({
          type: 'error',
          text1: 'Invalid Mobile Number',
          text2: 'Mobile number must be 11 digits.',
        });
        setLoading(false);
        // Alert.alert(
        //   'Invalid Mobile Number',
        //   'Mobile number must be 11 digits.',
        // );
        return;
      }

      if (gender) {
        const lowerCaseGender = gender.toLowerCase();

        if (lowerCaseGender !== 'male' && lowerCaseGender !== 'female') {
          Toast.show({
            type: 'error',
            text1: 'Invalid Gender.',
            text2: 'Gender must be male or female.',
          });
          setLoading(false);
          return;
        }
      }

      const userCredential = await auth().createUserWithEmailAndPassword(
        email,
        password,
      );
      const user = userCredential.user;

      await firestore().collection('Users').doc(user.uid).set({
        name,
        email,
        mobileNumber,
        gender,
        password,
        role: 'user',
        createdAt: firestore.FieldValue.serverTimestamp(),
        favCourses: [],
      });
      console.log('User account created & signed in!');
      Alert.alert('Success', 'User account created & Signed in!');
      setLoading(false);
      setName('');
      setEmail('');
      setGender('');
      setMobileNumber('');
      setPassword('');
      navigation.navigate('Login', {
        screen: route.params.screen,
      });
    } catch (error) {
      setLoading(false);
      setName('');
      setEmail('');
      setGender('');
      setMobileNumber('');
      setPassword('');
      if (error.code === 'auth/email-already-in-use') {
        Toast.show({
          type: 'error',
          text1: 'Email Already In Use',
          text2: 'This email is already registered.',
        });
      } else if (error.code === 'auth/invalid-email') {
        Toast.show({
          type: 'error',
          text1: 'Invalid Email',
          text2: 'The email address is badly formatted.',
        });
      } else {
        console.log('Error creating user:', error);
        // Alert.alert('Error', 'Error creating user: ' + error.message);
        Toast.show({
          type: 'error',
          text1: 'Error',
          text2: error.message,
        });
      }
    }
  };

  return (
    <View style={styles.container}>
      {loading && <ActivityIndicator size={'large'} color={THEME_COLOR} />}
      <ScrollView keyboardShouldPersistTaps={'always'}>
        <Text style={styles.headingText}>Let's get</Text>
        <Text style={styles.headingBackText}>Started</Text>

        <CustomInput
          value={name}
          onChangeText={text => setName(text)}
          placeholder={'Enter your Name'}
        />
        <CustomInput
          value={email}
          onChangeText={text => setEmail(text)}
          placeholder={'Enter your email'}
        />

        <CustomInput
          value={gender}
          onChangeText={text => setGender(text)}
          placeholder={'Enter your Gender'}
        />

        <CustomInput
          value={mobileNumber}
          onChangeText={text => setMobileNumber(text)}
          placeholder={'Enter your Mobile Number'}
          keyboardType={'numeric'}
        />
        <View>
          <CustomInput
            value={password}
            onChangeText={text => setPassword(text)}
            placeholder={'Enter your Password'}
            keyboardType={'numeric'}
            secureTextEntry={secureEntry}
          />
          <TouchableOpacity
            style={styles.eyeIcon}
            activeOpacity={0.7}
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
          <BgButton title={'SignUp'} color={WHITE} onClick={handleSignup} />
        </View>
        <View style={styles.footerContainer}>
          <Text style={styles.footerText}>
            Already have an account?{' '}
            <Text
              onPress={() =>
                navigation.navigate('Login', {
                  screen: route.params.screen,
                })
              }
              style={{color: THEME_COLOR}}>
              Login
            </Text>
          </Text>
        </View>
      </ScrollView>
    </View>
  );
};

export default Signup;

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
