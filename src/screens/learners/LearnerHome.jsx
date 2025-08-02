import {Image, StyleSheet, Text, View} from 'react-native';
import React from 'react';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {TEXT_COLOR, THEME_COLOR} from '../../utils/colors';
import {moderateScale} from 'react-native-size-matters';
import Home from './bottem-tabs/Home';
import Search from './bottem-tabs/Search';
import Profile from './bottem-tabs/Profile';
import Favourites from './bottem-tabs/Favourites';
import Ionicons from 'react-native-vector-icons/Ionicons';
import AntDesign from 'react-native-vector-icons/AntDesign';

import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import Cart from './bottem-tabs/Cart';

const Bottom = createBottomTabNavigator();

const LearnerHome = () => {
  return (
    <Bottom.Navigator
      screenOptions={{
        tabBarStyle: {height: 60},
      }}>
      <Bottom.Screen
        name="Home"
        component={Home}
        options={{
          headerTitle: 'Home',
          tabBarIcon: ({size, focused}) => {
            return (
              <Ionicons
                name={focused ? 'home' : 'home-outline'}
                color={focused ? THEME_COLOR : TEXT_COLOR}
                size={size}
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
                Home
              </Text>
            );
          },
        }}
      />
      <Bottom.Screen
        name="Search"
        component={Search}
        options={{
          tabBarIcon: ({size, focused}) => {
            return (
              <Ionicons
                name={focused ? 'search' : 'search-outline'}
                color={focused ? THEME_COLOR : TEXT_COLOR}
                size={size}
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
                Search
              </Text>
            );
          },
        }}
      />

      <Bottom.Screen
        name="Favourites"
        component={Favourites}
        options={{
          headerTitle: 'Favourites',
          tabBarIcon: ({size, focused}) => {
            return (
              <AntDesign
                name={focused ? 'star' : 'staro'}
                color={focused ? THEME_COLOR : TEXT_COLOR}
                size={size}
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
                Favourites
              </Text>
            );
          },
        }}
      />

      <Bottom.Screen
        name="Cart"
        component={Cart}
        options={{
          headerTitle: 'Your Cart',
          tabBarIcon: ({size, focused}) => {
            return (
              <MaterialCommunityIcons
                name={focused ? 'cart' : 'cart-outline'}
                color={focused ? THEME_COLOR : TEXT_COLOR}
                size={size}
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
                Cart
              </Text>
            );
          },
        }}
      />

      <Bottom.Screen
        name="Profile"
        component={Profile}
        options={{
          headerTitle: 'Profile',
          tabBarIcon: ({size, focused}) => {
            return (
              <Image
                source={
                  focused
                    ? require('../../images/user.png')
                    : require('../../images/user1.png')
                }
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

export default LearnerHome;

const styles = StyleSheet.create({});
