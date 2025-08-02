import {StyleSheet, Text, View} from 'react-native';
import React from 'react';
import {BG_COLOR, TEXT_COLOR, THEME_COLOR, WHITE} from '../../../utils/colors';
import {moderateScale, verticalScale} from 'react-native-size-matters';
import {FlatList} from 'react-native-gesture-handler';
import HistoryItem from '../../../Components/HistoryItem';

const CourseSell = () => {
  return (
    <View style={styles.container}>
      <View style={styles.gridView}>
        <View style={styles.gridCard}>
          <Text style={styles.heading}>{'Rs. 50,000'}</Text>
          <Text style={styles.title}>{'Total Sell'}</Text>
        </View>
        <View style={styles.gridCard}>
          <Text style={styles.heading}>{'Total 10'}</Text>
          <Text style={styles.title}>{'Courses'}</Text>
        </View>
      </View>
      <Text style={styles.historyHeading}>{'History'}</Text>
      <View style={styles.headingView}></View>
      <FlatList
        data={[1, 1, 1, 1, 1, 1, 1]}
        renderItem={({item, index}) => {
          return (
            <HistoryItem
              item={item}
              index={index}
              data={[1, 1, 1, 1, 1, 1, 1]}
            />
          );
        }}
      />
    </View>
  );
};

export default CourseSell;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: BG_COLOR,
  },
  gridView: {
    width: '90%',
    height: verticalScale(100),
    justifyContent: 'space-between',
    alignSelf: 'center',
    flexDirection: 'row',
    marginTop: moderateScale(20),
  },
  gridCard: {
    width: '45%',
    height: '100%',
    elevation: 5,
    backgroundColor: WHITE,
    borderRadius: moderateScale(8),
    borderColor: THEME_COLOR,
    borderWidth: 0.5,
    justifyContent: 'center',
    alignItems: 'center',
  },
  heading: {
    color: TEXT_COLOR,
    fontSize: moderateScale(20),
    fontWeight: '600',
  },
  title: {
    color: TEXT_COLOR,
    fontSize: moderateScale(15),
    fontWeight: '500',
    marginTop: moderateScale(10),
    opacity: 0.8,
  },
  historyHeading: {
    marginTop: moderateScale(30),
    marginBottom: moderateScale(1),
    marginLeft: moderateScale(22),
    marginRight: moderateScale(22),
    fontSize: moderateScale(22),
    color: TEXT_COLOR,
    fontWeight: '600',
  },
  headingView: {
    backgroundColor: THEME_COLOR,
    width: '24%',
    height: '0.6%',
    borderRadius: moderateScale(10),
    marginLeft: moderateScale(20),
  },
});
