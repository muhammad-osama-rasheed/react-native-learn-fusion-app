import {
  ActivityIndicator,
  Alert,
  Image,
  Keyboard,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useState} from 'react';
import {BG_COLOR, TEXT_COLOR, THEME_COLOR, WHITE} from '../../../utils/colors';
import {
  moderateScale,
  moderateVerticalScale,
  scale,
  verticalScale,
} from 'react-native-size-matters';
import CustomInput from '../../../Components/CustomInput';
import {Switch} from 'react-native-gesture-handler';
import BgButton from '../../../Components/BgButton';
import {launchCamera, launchImageLibrary} from 'react-native-image-picker';
import firestore from '@react-native-firebase/firestore';
import storage from '@react-native-firebase/storage';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {useNavigation, useRoute} from '@react-navigation/native';
import Toast from 'react-native-toast-message';
import Video from 'react-native-video';

const AddChapter = () => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [isActive, setIsActive] = useState(true);
  const [banner, setBanner] = useState(null);
  const [videoData, setVideoData] = useState(null);
  const [loading, setLoading] = useState(false);

  const navigation = useNavigation();
  const route = useRoute();

  const handleImage = () => {
    Alert.alert(
      'Select Image Source',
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
      ],
      {cancelable: true},
    );
  };

  const handleVideo = () => {
    Alert.alert(
      'Select Video Source',
      'Choose an option to select a Video',
      [
        {
          text: 'Take a Video',
          onPress: () => openVideoCamera(),
        },
        {
          text: 'Choose from Gallery',
          onPress: () => openVideoGallery(),
        },
        {
          text: 'Cancel',
          style: 'cancel',
        },
      ],
      {cancelable: true},
    );
  };

  const openCamera = async () => {
    const res = await launchCamera({mediaType: 'photo'});
    if (!res.didCancel && res.assets) {
      setBanner(res);
    }
  };

  const openGallery = async () => {
    const res = await launchImageLibrary({mediaType: 'photo'});
    if (!res.didCancel && res.assets) {
      setBanner(res);
    }
  };

  const openVideoCamera = async () => {
    const res = await launchCamera({mediaType: 'video'});
    if (!res.didCancel && res.assets) {
      setVideoData(res);
    }
  };

  const openVideoGallery = async () => {
    const res = await launchImageLibrary({mediaType: 'video'});
    if (!res.didCancel && res.assets) {
      setVideoData(res);
    }
  };

  const uploadChapter = async () => {
    Keyboard.dismiss();
    setLoading(true);
    if (
      title == '' ||
      description == '' ||
      !banner ||
      !banner.assets ||
      banner.assets.length === 0 ||
      !videoData ||
      !videoData.assets ||
      videoData.assets.length === 0
    ) {
      Toast.show({
        type: 'error',
        text1: 'Error',
        text2: 'All feilds are required.',
      });
      setLoading(false);
      return;
    }

    try {
      const name = await AsyncStorage.getItem('NAME');
      const email = await AsyncStorage.getItem('EMAIL');
      const id = await AsyncStorage.getItem('USERID');

      const reference = storage().ref(banner.assets[0].fileName);
      const pathToFile = banner.assets[0].uri;

      await reference.putFile(pathToFile);

      const url = await storage()
        .ref(banner.assets[0].fileName)
        .getDownloadURL();

      // Video

      const reference1 = storage().ref(videoData.assets[0].fileName);
      const pathToFile1 = videoData.assets[0].uri;

      await reference1.putFile(pathToFile1);

      const videoUrl = await storage()
        .ref(videoData.assets[0].fileName)
        .getDownloadURL();

      await firestore().collection('chapters').add({
        title: title,
        description: description,
        isLocked: isActive,
        banner: url,
        video: videoUrl,
        userId: id,
        userName: name,
        userEmail: email,
        courseId: route.params.item.id,
      });
      setLoading(false);
      Toast.show({
        type: 'success',
        text1: 'Success!',
        text2: 'Chapter uploaded successfully.',
      });
      navigation.goBack();
    } catch (error) {
      setLoading(false);
      Toast.show({
        type: 'error',
        text1: 'Error',
        text2: 'There was an error uploading the chapter.',
      });
    }
  };

  return (
    <View style={styles.container}>
      {loading && (
        <View style={styles.loadingOverlay}>
          <ActivityIndicator color={THEME_COLOR} size={'large'} />
        </View>
      )}
      <ScrollView keyboardShouldPersistTaps={'always'}>
        <TouchableOpacity style={styles.bannerView} onPress={handleImage}>
          {banner != null ? (
            <Image source={{uri: banner.assets[0].uri}} style={styles.banner} />
          ) : (
            <>
              <Image
                style={styles.addBannerIcon}
                source={require('../../../images/addicon.png')}
              />
              <Text style={styles.addBannerText}>Add Chapter Banner</Text>
            </>
          )}
        </TouchableOpacity>

        <TouchableOpacity style={styles.bannerView} onPress={handleVideo}>
          {videoData != null ? (
            <Video
              source={{uri: videoData.assets[0].uri}}
              style={styles.banner}
              controls={true}
              paused={true}
            />
          ) : (
            <>
              <Image
                style={styles.addBannerIcon}
                source={require('../../../images/addicon.png')}
              />
              <Text style={styles.addBannerText}>Add Chapter Video</Text>
            </>
          )}
        </TouchableOpacity>
        <CustomInput
          value={title}
          onChangeText={text => setTitle(text)}
          placeholder={'Enter Chapter Title'}
        />

        <CustomInput
          value={description}
          onChangeText={text => setDescription(text)}
          placeholder={'Enter Course Description'}
          multiline={true}
        />

        <View style={styles.activeView}>
          <Text style={styles.switchText}>Chapter is Locked: </Text>
          <Switch
            value={isActive}
            onValueChange={value => setIsActive(value)}
          />
        </View>
        <View style={styles.btnGap}>
          <BgButton
            onClick={() => {
              uploadChapter();
            }}
            title={'Upload Chapter'}
            color={WHITE}
          />
        </View>
      </ScrollView>
    </View>
  );
};

export default AddChapter;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: BG_COLOR,
  },
  bannerView: {
    width: '90%',
    height: verticalScale(180),
    borderWidth: 1,
    alignSelf: 'center',
    marginTop: moderateVerticalScale(20),
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: moderateScale(10),
    borderColor: '#9e9e9e',
  },
  addBannerIcon: {
    width: scale(20),
    height: scale(20),
  },
  addBannerText: {
    color: TEXT_COLOR,
    fontSize: moderateScale(16),
    marginTop: moderateVerticalScale(10),
    fontWeight: '600',
  },
  activeView: {
    width: '90%',
    marginTop: moderateVerticalScale(20),
    marginBottom: moderateVerticalScale(5),
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    alignSelf: 'center',
    paddingLeft: moderateScale(5),
    paddingRight: moderateScale(5),
  },
  switchText: {
    color: TEXT_COLOR,
    fontSize: moderateScale(16),
    fontWeight: '600',
  },
  btnGap: {
    marginBottom: moderateVerticalScale(80),
  },
  banner: {
    width: '100%',
    height: '100%',
    borderRadius: moderateScale(8),
  },
  loadingOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },
});
