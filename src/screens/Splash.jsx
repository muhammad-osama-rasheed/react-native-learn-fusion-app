import {Image, StatusBar, StyleSheet, Text, View} from 'react-native';
import {BG_COLOR, TEXT_COLOR, THEME_COLOR} from '../utils/colors';
import {SPLASH_TAGLINE} from '../utils/strings';
import {moderateScale} from 'react-native-size-matters';
import {useNavigation} from '@react-navigation/native';
import {useEffect} from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const Splash = () => {
  const navigation = useNavigation();

  useEffect(() => {
    setTimeout(() => {
      checkNavigation();
    }, 2000);
  }, []);

  const checkNavigation = async () => {
    const userId = await AsyncStorage.getItem('USERID');
    if (userId != null && userId == 'osama307@gmail.com') {
      navigation.navigate('TutorHome');
    } else if (userId != null && userId != 'osama307@gmail.com') {
      navigation.navigate('LearnerHome');
    } else {
      navigation.navigate('ChooseUserType');
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor={THEME_COLOR} />
      <Image
        style={styles.logo}
        source={require('../images/learnfusionlogo.jpg')}
      />
      {/* <Text style={styles.tagline}>{SPLASH_TAGLINE}</Text> */}
    </View>
  );
};

export default Splash;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: BG_COLOR,
  },
  logo: {
    width: '60%',
    height: '45%',
  },
  // tagline: {
  //   color: TEXT_COLOR,
  //   fontWeight: '600',
  //   fontSize: moderateScale(16),
  //   margin: 20,
  // },
});
