import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React from 'react';
import Modal from 'react-native-modal';
import {BG_COLOR, TEXT_COLOR, THEME_COLOR, WHITE} from '../utils/colors';
import {
  moderateScale,
  moderateVerticalScale,
  verticalScale,
} from 'react-native-size-matters';

const DeleteModal = ({
  showConfirmationModal,
  setShowConfirmationModal,
  deleteReview,
  title,
}) => {
  return (
    <Modal
      isVisible={showConfirmationModal}
      backdropOpacity={0.3}
      onBackdropPress={() => setShowConfirmationModal(false)}
      onBackButtonPress={() => setShowConfirmationModal(false)}>
      <View style={styles.confirmationModal}>
        <Text style={styles.confirmationModalText}>
          Do you want to delete this {title}?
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
              deleteReview();
            }}>
            <Text style={styles.deletebtnText}>Delete</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

export default DeleteModal;

const styles = StyleSheet.create({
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
});
