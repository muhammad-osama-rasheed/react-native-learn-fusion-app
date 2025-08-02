import {Image, ScrollView, StyleSheet, Text, View} from 'react-native';
import React, {useEffect, useState} from 'react';
import {BG_COLOR, TEXT_COLOR, THEME_COLOR, WHITE} from '../../../utils/colors';
import {useIsFocused, useNavigation, useRoute} from '@react-navigation/native';
import {
  moderateScale,
  moderateVerticalScale,
  verticalScale,
} from 'react-native-size-matters';
import BorderButton from '../../../Components/BorderButton';
import firestore from '@react-native-firebase/firestore';
import {FlatList} from 'react-native-gesture-handler';
import ChapterItem from './ChapterItem';

const CourseView = () => {
  const [chapters, setChapters] = useState('');
  const navigation = useNavigation();
  const route = useRoute();
  const isFocused = useIsFocused();

  const getCourse = async () => {
    const res = await firestore().collection('chapters').get();

    let temp = [];
    res.docs.forEach(doc => {
      if (doc.data().courseId == route.params.item.id) {
        temp.push({chapterId: doc.id, ...doc.data()});
      }
    });
    setChapters(temp);
  };

  useEffect(() => {
    getCourse();
  }, [isFocused]);

  return (
    <View style={styles.container}>
      <Image
        source={{uri: route.params.item.banner}}
        style={styles.bannerImage}
      />

      <Text style={styles.textTitle}>{route.params.item.title}</Text>
      <Text style={styles.textDetails}>
        <Text style={{fontWeight: '600'}}>Price:</Text> PKR{' '}
        <Text style={{color: THEME_COLOR, fontWeight: '600'}}>
          {route.params.item.price}
        </Text>
      </Text>
      <Text style={styles.textDetails}>
        <Text style={{fontWeight: '600'}}>Description:</Text>{' '}
        {route.params.item.description}
      </Text>
      <BorderButton
        color={THEME_COLOR}
        title={'Add Chapters'}
        onClick={() =>
          navigation.navigate('AddChapter', {
            item: route.params.item,
          })
        }
      />

      <FlatList
        data={chapters}
        renderItem={({item, index}) => {
          return <ChapterItem item={item} index={index} data={chapters} />;
        }}
      />
    </View>
  );
};

export default CourseView;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: BG_COLOR,
  },
  bannerImage: {
    width: '90%',
    height: '28%',
    alignSelf: 'center',
    marginTop: verticalScale(10),
    borderRadius: moderateScale(10),
    borderWidth: 1,
    borderColor: THEME_COLOR,
  },

  textTitle: {
    color: TEXT_COLOR,
    fontSize: moderateScale(20),
    fontWeight: '600',
    opacity: 0.8,
    marginTop: moderateVerticalScale(30),
    marginBottom: moderateVerticalScale(20),
    alignSelf: 'center',
  },

  textDetails: {
    width: '90%',
    alignSelf: 'center',
    color: TEXT_COLOR,
    fontSize: moderateScale(18),
    opacity: 0.7,
    marginBottom: moderateVerticalScale(5),
  },
});
