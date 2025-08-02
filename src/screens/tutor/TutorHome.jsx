import {Image, StyleSheet, Text, View} from 'react-native';
import React from 'react';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import LiveCourses from './bottom-tabs/LiveCourses';
import CourseSell from './bottom-tabs/CourseSell';
import TutorProfile from './bottom-tabs/TutorProfile';
import {TEXT_COLOR, THEME_COLOR} from '../../utils/colors';
import {moderateScale} from 'react-native-size-matters';

const Bottom = createBottomTabNavigator();

const TutorHome = () => {
  return (
    <Bottom.Navigator
      screenOptions={{
        tabBarStyle: {height: 60},
      }}>
      <Bottom.Screen
        name="LiveCourses"
        component={LiveCourses}
        options={{
          headerTitle: 'Courses',
          tabBarIcon: ({size, focused}) => {
            return (
              <Image
                source={require('../../images/courses.png')}
                style={{
                  height: size,
                  width: size,
                  tintColor: focused ? THEME_COLOR : 'black',
                }}
              />
            );
          },
          tabBarLabel: ({size, focused}) => {
            return (
              <Text
                style={{
                  color: focused ? THEME_COLOR : TEXT_COLOR,
                  fontSize: size,
                  marginBottom: moderateScale(3),
                }}>
                {'Courses'}
              </Text>
            );
          },
        }}
      />
      <Bottom.Screen
        name="CourseSell"
        component={CourseSell}
        options={{
          tabBarIcon: ({size, focused}) => {
            return (
              <Image
                source={require('../../images/sell.png')}
                style={{
                  height: size,
                  width: size,
                  tintColor: focused ? THEME_COLOR : 'black',
                }}
              />
            );
          },
          tabBarLabel: ({size, focused}) => {
            return (
              <Text
                style={{
                  color: focused ? THEME_COLOR : TEXT_COLOR,
                  fontSize: size,
                  marginBottom: moderateScale(3),
                }}>
                History
              </Text>
            );
          },
        }}
      />
      <Bottom.Screen
        name="TutorProfile"
        component={TutorProfile}
        options={{
          headerTitle: 'Profile',
          tabBarIcon: ({size, focused}) => {
            return (
              <Image
                source={require('../../images/user.png')}
                style={{
                  height: size,
                  width: size,
                  tintColor: focused ? THEME_COLOR : 'black',
                }}
              />
            );
          },
          tabBarLabel: ({size, focused}) => {
            return (
              <Text
                style={{
                  color: focused ? THEME_COLOR : TEXT_COLOR,
                  fontSize: size,
                  marginBottom: moderateScale(3),
                }}>
                Profile
              </Text>
            );
          },
        }}
      />
    </Bottom.Navigator>
  );
};

export default TutorHome;

const styles = StyleSheet.create({});
