import {StyleSheet, Text, View} from 'react-native';
import React, {useEffect, useState} from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {BG_COLOR} from '../../../utils/colors';
import {FlatList} from 'react-native-gesture-handler';
import FavouriteItem from '../../../Components/FavouriteItem';
import {useIsFocused} from '@react-navigation/native';
import firestore from '@react-native-firebase/firestore';

const Favourites = () => {
  const [courses, setCourses] = useState([]);

  const isFocused = useIsFocused();

  useEffect(() => {
    getCourses();
  }, [isFocused]);

  const getCourses = async () => {
    const userId = await AsyncStorage.getItem('USERID');
    if (userId) {
      const userDoc = await firestore().collection('Users').doc(userId).get();

      const userData = userDoc.data();
      const userDetails =
        userData && userData.favCourses ? userData.favCourses : [];
      setCourses(userDetails);
    }
  };

  const updateFavCourse = async item => {
    const userId = await AsyncStorage.getItem('USERID');

    const favs = courses.filter(x => x.id != item.id);

    await firestore().collection('Users').doc(userId).update({
      favCourses: favs,
    });
    getCourses();
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={courses}
        renderItem={({item, index}) => {
          return (
            <FavouriteItem
              item={item}
              index={index}
              data={courses}
              onFavClick={() => {
                updateFavCourse(item);
              }}
            />
          );
        }}
      />
    </View>
  );
};

export default Favourites;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: BG_COLOR,
  },
});
