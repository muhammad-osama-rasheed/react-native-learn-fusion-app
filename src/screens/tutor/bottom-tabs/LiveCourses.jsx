import {
  ActivityIndicator,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import {BG_COLOR, TEXT_COLOR, THEME_COLOR, WHITE} from '../../../utils/colors';
import {
  moderateScale,
  moderateVerticalScale,
  scale,
  verticalScale,
} from 'react-native-size-matters';
import {useIsFocused, useNavigation} from '@react-navigation/native';
import {FlatList} from 'react-native-gesture-handler';
import CourseItem from '../../../Components/CourseItem';
import firestore from '@react-native-firebase/firestore';
import Modal from 'react-native-modal';
import Entypo from 'react-native-vector-icons/Entypo';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import AntDesign from 'react-native-vector-icons/AntDesign';
import Toast from 'react-native-toast-message';

const LiveCourses = () => {
  const [courses, setCourses] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [showConfirmationModal, setShowConfirmationModal] = useState(false);
  const [selectedItem, setSelectedItem] = useState('');
  const [loading, setLoading] = useState(false);
  const [isCouseloading, setIsCourseLoading] = useState(false);

  const navigation = useNavigation();
  const isFocused = useIsFocused();

  const getCoursesData = async () => {
    setIsCourseLoading(true);
    setLoading(true);

    const fetchData = await firestore().collection('courses').get();
    // const courseId = await fetchData.docs.map(doc => doc.id);
    // console.log('ID: ', courseId);
    const courseData = await fetchData.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
    }));
    setCourses(courseData);
    setLoading(false);
    setIsCourseLoading(false);
  };

  useEffect(() => {
    getCoursesData();
  }, [isFocused]);

  const deleteCourse = async () => {
    setLoading(true);
    try {
      await firestore().collection('courses').doc(selectedItem.id).delete();
      getCoursesData();

      setLoading(false);
      Toast.show({
        type: 'success',
        text1: 'DELETED',
        text2: 'Course Deleted Successfully',
      });
    } catch (error) {
      setLoading(false);
      console.error('Error: ', error.message);
      Toast.show({
        type: 'error',
        text1: 'Error',
        text2: 'Failed to delete a Course',
      });
    }
  };

  return (
    <View style={styles.container}>
      {loading && (
        <ActivityIndicator
          style={[
            styles.loadingOverlay,
            {backgroundColor: isCouseloading ? BG_COLOR : 'rgba(0,0,0,0.3)'},
          ]}
          color={THEME_COLOR}
          size={'large'}
        />
      )}
      <FlatList
        data={courses}
        renderItem={({item, index}) => {
          return (
            <CourseItem
              item={item}
              index={index}
              data={courses}
              onClickModal={() => {
                setSelectedItem(item);
                setShowModal(true);
              }}
            />
          );
        }}
      />

      <TouchableOpacity
        style={styles.addBtn}
        onPress={() => {
          navigation.navigate('AddCourse');
        }}>
        <Image
          style={styles.addIcon}
          source={require('../../../images/plus.png')}
        />
        <Text style={styles.addText}>Add New Course</Text>
      </TouchableOpacity>
      <Modal
        style={{margin: 0}}
        isVisible={showModal}
        onBackdropPress={() => setShowModal(false)}
        onBackButtonPress={() => setShowModal(false)}
        backdropOpacity={0.3}>
        <View style={styles.modalView}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalHeaderTitle}>Select Option</Text>
            <TouchableOpacity onPress={() => setShowModal(false)}>
              <Entypo name={'cross'} color={'black'} size={30} />
            </TouchableOpacity>
          </View>
          <View style={styles.headerLine}></View>
          <TouchableOpacity
            style={styles.options}
            onPress={() => {
              setShowModal(false);
              navigation.navigate('EditCourse', {
                data: selectedItem,
              });
            }}>
            <FontAwesome name={'edit'} color={'green'} size={30} />
            <Text style={styles.editDeleteText}>Edit course</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.options}
            onPress={() => {
              setShowModal(false);
              setShowConfirmationModal(true);
            }}>
            <AntDesign name={'delete'} color={'red'} size={30} />
            <Text style={styles.editDeleteText}>Delete course</Text>
          </TouchableOpacity>
        </View>
      </Modal>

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
                deleteCourse();
              }}>
              <Text style={styles.deletebtnText}>Delete</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
};

export default LiveCourses;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: BG_COLOR,
  },
  addBtn: {
    height: verticalScale(50),
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    bottom: moderateScale(20),
    right: moderateScale(20),
    backgroundColor: THEME_COLOR,
    borderRadius: moderateScale(30),
    flexDirection: 'row',
    paddingLeft: moderateScale(10),
    paddingRight: moderateScale(10),
  },
  addIcon: {
    width: scale(25),
    height: scale(25),
    tintColor: WHITE,
  },
  addText: {
    color: WHITE,
    fontSize: moderateScale(16),
    marginRight: moderateScale(5),
    fontWeight: '600',
  },
  modalView: {
    width: '100%',
    height: verticalScale(200),
    backgroundColor: BG_COLOR,
    position: 'absolute',
    bottom: 0,
    borderTopLeftRadius: moderateScale(20),
    borderTopRightRadius: moderateScale(20),
  },
  modalHeader: {
    width: '90%',
    justifyContent: 'space-between',
    flexDirection: 'row',
    alignSelf: 'center',
    marginTop: moderateVerticalScale(20),
  },
  modalHeaderTitle: {
    fontSize: moderateScale(18),
    fontWeight: '600',
    color: TEXT_COLOR,
  },
  options: {
    width: '90%',
    alignSelf: 'center',
    flexDirection: 'row',
    marginTop: moderateScale(20),
  },
  editDeleteText: {
    fontSize: moderateScale(20),
    marginLeft: moderateScale(10),
    color: TEXT_COLOR,
    opacity: 0.8,
  },
  headerLine: {
    width: '90%',
    height: verticalScale(1),
    alignSelf: 'center',
    backgroundColor: '#9e9e9e',
    marginTop: moderateVerticalScale(8),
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
  loadingOverlay: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
