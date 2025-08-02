import {BackHandler, Image, StyleSheet, Text, View} from 'react-native';
import {BG_COLOR, TEXT_COLOR, THEME_COLOR, WHITE} from '../utils/colors';
import {LEARNER_TITLE, SELECT_USER, TUTOR_TITLE} from '../utils/strings';
import {moderateScale} from 'react-native-size-matters';
import BgButton from '../Components/BgButton';
import BorderButton from '../Components/BorderButton';
import {useNavigation} from '@react-navigation/native';

const ChooseUserType = () => {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <Image style={styles.userImage} source={require('../images/user.jpg')} />

      <Text style={styles.heading}>{SELECT_USER}</Text>
      <BgButton
        title={TUTOR_TITLE}
        color={WHITE}
        onClick={() => {
          navigation.navigate('Login', {
            screen: 'tutor',
          });
        }}
      />
      <BorderButton
        title={LEARNER_TITLE}
        color={THEME_COLOR}
        onClick={() => {
          navigation.navigate('Login', {
            screen: 'learner',
          });
        }}
      />

      <View style={styles.exitButtonContainer}>
        <BgButton
          title="Exit"
          color={WHITE}
          onClick={() => {
            BackHandler.exitApp();
          }}
        />
      </View>
    </View>
  );
};

export default ChooseUserType;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: BG_COLOR,
  },
  userImage: {
    width: '90%',
    height: '30%',
    margin: moderateScale(20),
    borderRadius: 10,
    // borderWidth: 2,
    // borderColor: THEME_COLOR,
  },

  heading: {
    fontSize: moderateScale(18),
    color: TEXT_COLOR,
    alignSelf: 'center',
    fontWeight: '700',
    marginTop: moderateScale(30),
  },

  exitButtonContainer: {
    flex: 2,
    justifyContent: 'flex-end',
    marginBottom: moderateScale(25),
  },
});
