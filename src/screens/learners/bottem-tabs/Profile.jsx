import {
  ActivityIndicator,
  Alert,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import auth from '@react-native-firebase/auth';
import firestore from '@react-native-firebase/firestore';
import storage from '@react-native-firebase/storage';
import {useIsFocused, useNavigation} from '@react-navigation/native';
import Toast from 'react-native-toast-message';
import {
  moderateScale,
  moderateVerticalScale,
  scale,
  verticalScale,
} from 'react-native-size-matters';
import {BG_COLOR, TEXT_COLOR, THEME_COLOR, WHITE} from '../../../utils/colors';
import {launchCamera, launchImageLibrary} from 'react-native-image-picker';
import Modal from 'react-native-modal';
import ProfileDetails from '../../../Components/ProfileDetails';
import {ScrollView} from 'react-native-gesture-handler';

const Profile = () => {
  const [user, setUser] = useState('');
  const [image, setImage] = useState(null);
  const [id, setId] = useState('');
  const [userProfileImage, setUserProfileImage] = useState(null);
  const [showConfirmationModal, setShowConfirmationModal] = useState(false);
  const [loading, setLoading] = useState(false);

  const navigation = useNavigation();
  const isFocused = useIsFocused();

  const fetchUserDetails = async () => {
    try {
      const currentUserDetails = await auth().currentUser;
      setId(currentUserDetails.uid);

      const data = await firestore()
        .collection('Users')
        .doc(currentUserDetails.uid)
        .get();

      const userData = data.data();
      setUser(userData);
      console.log(user);
    } catch (error) {
      console.error('Error:', error.message);
    }
  };

  const formattedGender = user && user.gender ? user.gender.toLowerCase() : '';

  const handleImage = () => {
    Alert.alert(
      'Select an Image Source',
      'Choose an option to select an image',
      [
        {
          text: 'Take a Photo',
          onPress: () => openCamera(),
        },
        {
          text: 'Choose from Gallery',
          onPress: () => openGallery(),
        },
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {cancelable: true},
      ],
    );
  };

  const openCamera = async () => {
    const res = await launchCamera({mediaType: 'photo'});
    console.log('res: ', res);
    if (!res.didCancel && res.assets && res.assets.length > 0) {
      setImage(res);
      setShowConfirmationModal(true);
    }
  };

  const openGallery = async () => {
    const res = await launchImageLibrary({mediaType: 'photo'});
    if (!res.didCancel && res.assets && res.assets.length > 0) {
      setImage(res);
      setShowConfirmationModal(true);
    }
  };

  const uploadImage = async () => {
    setLoading(true);
    if (!image) {
      Toast.show({
        type: 'error',
        text1: 'Error',
        text2: 'No image selected',
      });
      setLoading(false);
      return;
    }

    try {
      if (userProfileImage != null) {
        const refUrl = storage().refFromURL(userProfileImage.profile);
        await refUrl.delete();

        await firestore()
          .collection('profile')
          .doc(userProfileImage.id)
          .delete();

        setUserProfileImage(null);
      }

      const currentUserDetails = await auth().currentUser;

      const reference = storage().ref(image.assets[0].fileName);
      const pathToFile = image.assets[0].uri;

      await reference.putFile(pathToFile);

      const url = await storage()
        .ref(image.assets[0].fileName)
        .getDownloadURL();

      await firestore().collection('profile').add({
        profile: url,
        userId: currentUserDetails.uid,
        createdAt: firestore.FieldValue.serverTimestamp(),
      });

      fetchProfileImage();

      setLoading(false);
      Toast.show({
        type: 'success',
        text1: 'Success',
        text2: 'Profile Uploaded Successfully.',
      });
    } catch (error) {
      setLoading(false);
      Toast.show({
        type: 'error',
        text1: 'Error',
        text2: 'Failed to Upload a Profile.',
      });
    }
  };

  const fetchProfileImage = async () => {
    try {
      const currentUserDetails = await auth().currentUser;
      const res = await firestore().collection('profile').get();

      let temp = [];
      res.docs.forEach(doc => {
        if (currentUserDetails.uid == doc.data().userId) {
          temp.push({id: doc.id, ...doc.data()});
        }

        if (temp.length > 0) {
          setUserProfileImage(temp[0]);
        } else {
          setUserProfileImage(null);
        }
      });
    } catch (error) {
      console.error('Error fetching profile image:', error.message);
    }
  };

  const deleteProfileImage = async () => {
    setLoading(true);
    try {
      if (userProfileImage == null) {
        Toast.show({
          type: 'error',
          text1: 'No Image Found',
          text2: 'You have not uploaded any image to delete.',
        });
        setLoading(false);
        return;
      }
      if (userProfileImage != null) {
        const refUrl = storage().refFromURL(userProfileImage.profile);
        await refUrl.delete();

        await firestore()
          .collection('profile')
          .doc(userProfileImage.id)
          .delete();

        setUserProfileImage(null);

        setLoading(false);
        Toast.show({
          type: 'success',
          text1: 'Success',
          text2: 'Profile Deleted Successfully.',
        });
      }
    } catch (error) {
      setLoading(false);
      console.error('Error: ', error.message);
      Toast.show({
        type: 'error',
        text1: 'Error',
        text2: 'Failed to Delete Profile.',
      });
    }
  };

  const handleLogout = async () => {
    setLoading(true);
    try {
      await AsyncStorage.removeItem('USERID');
      await AsyncStorage.removeItem('NAME');
      await AsyncStorage.removeItem('EMAIL');
      await AsyncStorage.removeItem('GENDER');
      await AsyncStorage.removeItem('MOBILENUMBER');
      await AsyncStorage.removeItem('ROLE');

      navigation.reset({
        index: 0,
        routes: [{name: 'ChooseUserType'}],
      });

      await auth().signOut();

      navigation.navigate('ChooseUserType');

      setLoading(false);

      Toast.show({
        type: 'success',
        text1: 'Success',
        text2: 'Logout Successfully',
      });
    } catch (error) {
      console.error('Error: ', error.message);
      Toast.show({
        type: 'error',
        text1: 'Error',
        text2: 'Failed to Logout',
      });
    }
  };

  useEffect(() => {
    fetchUserDetails();
    fetchProfileImage();
  }, [isFocused]);

  return (
    <View style={styles.container}>
      {loading && (
        <ActivityIndicator
          style={styles.loadingOverlay}
          color={THEME_COLOR}
          size={'large'}
        />
      )}
      <ScrollView>
        <TouchableOpacity
          style={styles.uploadImageView}
          onPress={() => handleImage()}>
          {formattedGender == 'female' ? (
            <Image
              style={styles.welcomeImage}
              source={
                userProfileImage && userProfileImage.profile
                  ? {uri: userProfileImage.profile}
                  : require('../../../images/woman.png')
              }
            />
          ) : (
            <Image
              style={styles.welcomeImage}
              resizeMode="contain"
              source={
                userProfileImage && userProfileImage.profile
                  ? {uri: userProfileImage.profile}
                  : require('../../../images/boy.png')
              }
            />
          )}

          <TouchableOpacity style={styles.uploadPlusView}>
            <Image
              style={styles.uploadPlusImage}
              source={require('../../../images/plus1.png')}
            />
          </TouchableOpacity>
        </TouchableOpacity>

        <View style={styles.profileIconView}>
          <TouchableOpacity onPress={() => handleImage()}>
            <Image
              style={styles.uploadProfileImage}
              source={require('../../../images/uploadProfile.png')}
            />
          </TouchableOpacity>

          <TouchableOpacity onPress={() => deleteProfileImage()}>
            <Image
              style={styles.deleteProfileImage}
              source={require('../../../images/delete.png')}
            />
          </TouchableOpacity>

          <TouchableOpacity onPress={() => handleLogout()}>
            <Image
              style={styles.logoutProfileImage}
              source={require('../../../images/logout.png')}
            />
          </TouchableOpacity>
        </View>

        <ProfileDetails setLoading={setLoading} handleLogout={handleLogout} />

        <Modal
          isVisible={showConfirmationModal}
          backdropOpacity={0.3}
          onBackdropPress={() => setShowConfirmationModal(false)}
          onBackButtonPress={() => setShowConfirmationModal(false)}>
          <View style={styles.confirmationModal}>
            <Text style={styles.confirmationModalText}>
              Do you want to delete this Course?
            </Text>

            <View style={styles.confirmationModalButton}>
              <TouchableOpacity
                style={styles.cancelbtn}
                onPress={() => setShowConfirmationModal(false)}>
                <Text style={styles.cancelbtnText}>Cancel</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.deletebtn}
                onPress={() => {
                  setShowConfirmationModal(false);
                  uploadImage();
                }}>
                <Text style={styles.deletebtnText}>Upload</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>
      </ScrollView>
    </View>
  );
};

export default Profile;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: BG_COLOR,
  },
  uploadImageView: {
    width: scale(120),
    height: scale(120),
    marginTop: moderateVerticalScale(25),
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
  },
  welcomeImage: {
    width: '100%',
    height: '100%',
    borderRadius: moderateScale(100),
  },
  uploadPlusView: {
    width: scale(25),
    height: scale(25),
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: BG_COLOR,
    borderRadius: moderateScale(50),
    position: 'absolute',
    right: 0,
    bottom: 0,
    borderWidth: moderateScale(0.2),
  },
  uploadPlusImage: {
    height: scale(15),
    width: scale(15),
  },

  confirmationModal: {
    width: '90%',
    backgroundColor: BG_COLOR,
    alignSelf: 'center',
    borderRadius: moderateScale(10),
    paddingBottom: moderateScale(30),
  },
  confirmationModalText: {
    width: '90%',
    alignSelf: 'center',
    fontSize: moderateScale(18),
    color: TEXT_COLOR,
    marginTop: moderateVerticalScale(15),
  },
  confirmationModalButton: {
    width: '90%',
    alignSelf: 'center',
    justifyContent: 'flex-end',
    flexDirection: 'row',
    marginTop: moderateVerticalScale(20),
  },
  cancelbtn: {
    width: '30%',
    height: verticalScale(45),
    borderWidth: 1,
    borderColor: THEME_COLOR,
    borderRadius: moderateScale(10),
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: moderateScale(10),
  },
  cancelbtnText: {
    color: THEME_COLOR,
    fontSize: moderateScale(18),
    fontWeight: '600',
  },

  deletebtn: {
    width: '30%',
    height: verticalScale(45),
    backgroundColor: THEME_COLOR,
    borderRadius: moderateScale(10),
    justifyContent: 'center',
    alignItems: 'center',
  },
  deletebtnText: {
    color: WHITE,
    fontSize: moderateScale(18),
    fontWeight: '600',
  },
  profileIconView: {
    width: '45%',
    marginTop: moderateVerticalScale(20),
    marginBottom: moderateVerticalScale(25),
    flexDirection: 'row',
    alignSelf: 'center',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  deleteProfileImage: {
    width: scale(30),
    height: scale(30),
  },
  uploadProfileImage: {
    width: scale(30),
    height: scale(30),
  },
  logoutProfileImage: {
    width: scale(25),
    height: scale(25),
  },
  loadingOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.3)',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1,
  },
});
