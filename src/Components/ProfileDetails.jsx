import {
  ActivityIndicator,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import firestore from '@react-native-firebase/firestore';
import auth from '@react-native-firebase/auth';
import {useIsFocused} from '@react-navigation/native';
import {
  moderateScale,
  moderateVerticalScale,
  scale,
  verticalScale,
} from 'react-native-size-matters';
import {BG_COLOR, TEXT_COLOR, THEME_COLOR, WHITE} from '../utils/colors';
import Modal from 'react-native-modal';

const ProfileDetails = ({handleLogout, setLoading}) => {
  const [user, setUser] = useState('');
  const [id, setId] = useState('');
  const [name, setName] = useState('');
  const [role, setRole] = useState('');
  const [gender, setGender] = useState('');
  const [helloModal, setHelloModal] = useState(false);

  const isFocused = useIsFocused();

  const userDetails = async () => {
    setLoading(true);
    const currentUser = await auth().currentUser;
    setId(currentUser.uid);
    const data = await firestore()
      .collection('Users')
      .doc(currentUser.uid)
      .get();

    const userData = data.data();
    setUser(userData);

    if (userData) {
      formattedDetails();
    }
    setLoading(false);
  };

  const formattedDetails = () => {
    if (user) {
      if (user.role) {
        const userRole = user.role;
        const formattedRole =
          userRole.charAt(0).toUpperCase() + userRole.slice(1);
        setRole(formattedRole);
      } else {
        setRole('');
      }

      if (user.gender) {
        const userGender = user.gender;
        const formattedGender =
          userGender.charAt(0).toUpperCase() + userGender.slice(1);
        setGender(formattedGender);
      } else {
        setGender('');
      }

      if (user.name) {
        const userName = user.name;
        const finalName = userName
          .split(' ')
          .map(word => word.charAt(0).toUpperCase() + word.slice(1))
          .join(' ');
        setName(finalName);
      } else {
        setName('');
      }
    }
  };

  useEffect(() => {
    userDetails();
  }, [isFocused]);

  useEffect(() => {
    formattedDetails();
  }, [user]);

  return (
    <>
      <TouchableOpacity style={styles.userDetailsView}>
        <Image style={styles.userImage} source={require('../images/id.png')} />
        <Text style={[styles.userText, {fontSize: moderateScale(13)}]}>
          {id}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.userDetailsView}
        onPress={() => setHelloModal(true)}>
        <Image
          style={styles.userImage}
          source={require('../images/name.png')}
        />
        <Text style={styles.userText}>{name}</Text>
      </TouchableOpacity>

      <View style={styles.userDetailsView}>
        <Image
          style={styles.userImage}
          source={require('../images/email.png')}
        />
        <Text style={styles.userText}>{user.email}</Text>
      </View>

      <View style={styles.userDetailsView}>
        <Image
          style={styles.userImage}
          source={require('../images/role.png')}
        />
        <Text style={styles.userText}>{role}</Text>
      </View>

      <View style={styles.userDetailsView}>
        <Image
          style={styles.userImage}
          source={require('../images/gender.png')}
        />
        <Text style={styles.userText}>{gender}</Text>
      </View>

      <View style={styles.userDetailsView}>
        <Image
          style={styles.userImage}
          source={require('../images/contact.png')}
        />
        <Text style={styles.userText}>{user.mobileNumber}</Text>
      </View>

      <TouchableOpacity
        onPress={handleLogout}
        style={[
          styles.userDetailsView,
          {marginBottom: moderateVerticalScale(50)},
        ]}>
        <Image
          style={styles.userImage}
          source={require('../images/logout1.png')}
        />
        <Text style={styles.userText}>Logout</Text>
      </TouchableOpacity>

      <Modal
        isVisible={helloModal}
        backdropOpacity={0.3}
        onBackButtonPress={() => setHelloModal(false)}
        onBackdropPress={() => setHelloModal(false)}>
        <View style={styles.helloModalView}>
          <Text style={styles.modalText}>
            Hello, <Text style={{color: THEME_COLOR}}>{name}</Text>.
          </Text>
          <Text style={styles.modalText}>Best Of Luck!</Text>
          <Image
            style={styles.modalImage}
            source={require('../images/hello.png')}
          />
          <View
            style={{width: '90%', alignSelf: 'center', alignItems: 'flex-end'}}>
            <TouchableOpacity
              style={styles.cancelbtn}
              onPress={() => setHelloModal(false)}>
              <Text style={styles.modalCancelText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </>
  );
};

export default ProfileDetails;

const styles = StyleSheet.create({
  userDetailsView: {
    width: '85%',
    height: verticalScale(45),
    backgroundColor: WHITE,
    alignSelf: 'center',
    elevation: 5,
    marginTop: moderateVerticalScale(15),
    borderRadius: moderateScale(8),
    flexDirection: 'row',
    alignItems: 'center',
    paddingRight: moderateScale(10),
    paddingLeft: moderateScale(10),
  },
  userText: {
    width: '80%',
    color: TEXT_COLOR,
    fontSize: moderateScale(15),
    opacity: 0.8,
    marginLeft: moderateScale(15),
  },
  userImage: {
    width: scale(25),
    height: scale(25),
  },
  helloModalView: {
    width: '90%',
    backgroundColor: BG_COLOR,
    borderRadius: moderateScale(8),
    alignSelf: 'center',
    alignItems: 'center',
    paddingBottom: moderateVerticalScale(20),
  },
  modalText: {
    fontSize: moderateScale(18),
    color: TEXT_COLOR,
    marginTop: moderateVerticalScale(15),
  },
  modalImage: {
    width: scale(60),
    height: scale(60),
    marginTop: moderateVerticalScale(15),
  },
  cancelbtn: {
    width: '35%',
    height: verticalScale(40),
    marginTop: moderateVerticalScale(15),
    borderWidth: 1,
    borderColor: THEME_COLOR,
    borderRadius: moderateScale(8),
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalCancelText: {
    fontSize: moderateScale(15),
    color: THEME_COLOR,
  },
});
