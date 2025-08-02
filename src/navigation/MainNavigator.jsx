import {NavigationContainer} from '@react-navigation/native';
import {createStackNavigator} from '@react-navigation/stack';
import Splash from '../screens/Splash';
import ChooseUserType from '../screens/ChooseUserType';
import Login from '../screens/login/Login';
import TutorHome from '../screens/tutor/TutorHome';
import LearnerHome from '../screens/learners/LearnerHome';
import AddCourse from '../screens/tutor/courses/AddCourse';
import Singup from '../screens/login/Singup';
import CourseView from '../screens/tutor/courses/CourseView';
import AddChapter from '../screens/tutor/courses/AddChapter';
import EditCourse from '../screens/tutor/courses/EditCourse';
import CourseDetails from '../screens/learners/courses/CourseDetails';
import AddReviews from '../screens/learners/review/AddReviews';
import ReviewItem from '../screens/learners/review/ReviewItem';

const Stack = createStackNavigator();

const MainNavigator = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen
          name="Splash"
          component={Splash}
          options={{headerShown: false}}
        />

        <Stack.Screen
          name="ChooseUserType"
          component={ChooseUserType}
          options={{headerShown: false}}
        />

        <Stack.Screen
          name="Login"
          component={Login}
          options={{headerShown: true, headerTitle: ''}}
        />

        <Stack.Screen
          name="Signup"
          component={Singup}
          options={{headerShown: true, headerTitle: ''}}
        />

        <Stack.Screen
          name="TutorHome"
          component={TutorHome}
          options={{headerShown: false}}
        />

        <Stack.Screen
          name="LearnerHome"
          component={LearnerHome}
          options={{headerShown: false}}
        />

        <Stack.Screen
          name="AddCourse"
          component={AddCourse}
          options={{headerShown: true, headerTitle: 'Add Course'}}
        />

        <Stack.Screen
          name="CourseView"
          component={CourseView}
          options={{headerShown: true, headerTitle: 'Course Details'}}
        />
        <Stack.Screen
          name="AddChapter"
          component={AddChapter}
          options={{headerShown: true, headerTitle: 'Add Chapter'}}
        />

        <Stack.Screen
          name="EditCourse"
          component={EditCourse}
          options={{headerShown: true, headerTitle: 'Edit Course'}}
        />

        <Stack.Screen
          name="CourseDetails"
          component={CourseDetails}
          options={{headerShown: true, headerTitle: 'Course Details'}}
        />

        <Stack.Screen
          name="AddReviews"
          component={AddReviews}
          options={{headerShown: true, headerTitle: 'Add Review'}}
        />

        <Stack.Screen
          name="ReviewItem"
          component={ReviewItem}
          options={{headerShown: true, headerTitle: 'All Reviews'}}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default MainNavigator;
