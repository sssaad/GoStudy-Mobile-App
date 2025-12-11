// RegisterModal.tsx
import React, { useState } from 'react';
import {
  Modal,
  View,
  StyleSheet,
  TouchableOpacity,
  Pressable,
  TextInput,
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialIcons';
import Feather from 'react-native-vector-icons/Feather';
import CustomText from '../reuseable/CustomText';
import CustomTouchableOpacity from '../reuseable/CustomTouchable';
import {
  normalizeFont,
  normalizeHeight,
  normalizeWidth,
} from '../../../utils/CommonFunctions';
import { AppColors } from '../../../constants/AppColors';
import { activeOpacity } from '../../../constants/AppConstants';

interface Props {
  visible: boolean;
  onClose: () => void;
  onRegister?: (data: {
    childName: string;
    email: string;
    password: string;
    confirmPassword: string;
    phone: string;
    countryCode: string;
    parentEmail: string;
  }) => void;
  initialCountryCode?: string;
}

const RegisterModal: React.FC<Props> = ({
  visible,
  onClose,
  onRegister,
  initialCountryCode = 'PK +92',
}) => {
  const [childName, setChildName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [countryCode, setCountryCode] = useState(initialCountryCode);
  const [phone, setPhone] = useState('');
  const [parentEmail, setParentEmail] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const isValid =
    childName.trim().length > 0 &&
    /\S+@\S+\.\S+/.test(email) &&
    password.length >= 6 &&
    password === confirmPassword;

  const handleRegister = () => {
    if (!isValid) return;
    onRegister &&
      onRegister({
        childName,
        email,
        password,
        confirmPassword,
        phone,
        countryCode,
        parentEmail,
      });
  };

  return (
    <Modal visible={visible} transparent animationType="fade" statusBarTranslucent>
      {/* overlay click closes */}
      <Pressable style={styles.overlay} onPress={onClose} />

      <SafeAreaView style={styles.safeArea}>
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          style={styles.keyboardAvoid}>
          <ScrollView
            contentContainerStyle={styles.container}
            keyboardShouldPersistTaps="handled">
            <View style={styles.popup}>
              {/* close */}
              <TouchableOpacity
                activeOpacity={activeOpacity}
                onPress={onClose}
                style={styles.closeBtn}>
                <Feather name="x" size={normalizeFont(22)} color={AppColors.placeholder} />
              </TouchableOpacity>

              {/* logo */}
              <Image
                source={require('../../../assets/images/subscription/learnImageLogin.png')} // replace with your logo path
                style={styles.logo}
                resizeMode="contain"
              />

              <CustomText
                fontSize={13}
                fontType="medium"
                text={"You're Registering on Behalf of Your Child"}
                color={AppColors.placeholder}
                style={{ marginTop: normalizeHeight(15), marginBottom: normalizeHeight(10),  alignSelf:"center" }}
              />

              {/* Inputs */}
              <TextInput
                placeholder="Child's Name"
                placeholderTextColor={AppColors.placeholder}
                value={childName}
                onChangeText={setChildName}
                style={styles.input}
                returnKeyType="next"
              />

              <TextInput
                placeholder="Email"
                placeholderTextColor={AppColors.placeholder}
                keyboardType="email-address"
                value={email}
                onChangeText={setEmail}
                style={styles.input}
                autoCapitalize="none"
              />

              {/* Password with eye */}
              <View style={styles.inputRow}>
                <TextInput
                  placeholder="Password"
                  placeholderTextColor={AppColors.placeholder}
                  secureTextEntry={!showPassword}
                  value={password}
                  onChangeText={setPassword}
                  style={styles.inputWithIcon}
                  autoCapitalize="none"
                />
                <TouchableOpacity
                  onPress={() => setShowPassword(s => !s)}
                  activeOpacity={activeOpacity}
                  style={styles.eyeBtn}>
                  <Feather name={showPassword ? 'eye' : 'eye-off'} size={20} color={AppColors.placeholder} />
                </TouchableOpacity>
              </View>

              <View style={styles.inputRow}>
                <TextInput
                  placeholder="Confirm Password"
                  placeholderTextColor={AppColors.placeholder}
                  secureTextEntry={!showConfirm}
                  value={confirmPassword}
                  onChangeText={setConfirmPassword}
                  style={styles.inputWithIcon}
                  autoCapitalize="none"
                />
                <TouchableOpacity
                  onPress={() => setShowConfirm(s => !s)}
                  activeOpacity={activeOpacity}
                  style={styles.eyeBtn}>
                  <Feather name={showConfirm ? 'eye' : 'eye-off'} size={20} color={AppColors.placeholder} />
                </TouchableOpacity>
              </View>

              {/* Country code + phone */}
              <View style={styles.phoneRow}>
                <TouchableOpacity
                  activeOpacity={activeOpacity}
                  style={styles.countryPicker}
                  onPress={() => {
                    // placeholder: if you have a country picker, open it here
                    // For now we'll toggle between two examples
                    setCountryCode(prev => (prev === 'PK +92' ? 'AE +971' : 'PK +92'));
                  }}>
                  <CustomText fontSize={13} fontType="medium" text={countryCode} color={AppColors.black} />
                  <Icon name="keyboard-arrow-down" size={20} color={AppColors.placeholder} />
                </TouchableOpacity>

                <TextInput
                  placeholder="Phone Number"
                  placeholderTextColor={AppColors.placeholder}
                  keyboardType="phone-pad"
                  value={phone}
                  onChangeText={setPhone}
                  style={styles.phoneInput}
                />
              </View>

              <TextInput
                placeholder="Parent Email"
                placeholderTextColor={AppColors.placeholder}
                keyboardType="email-address"
                value={parentEmail}
                onChangeText={setParentEmail}
                style={styles.input}
                autoCapitalize="none"
              />

              <CustomTouchableOpacity
                              text="Register"
                              onPress={handleRegister}
                              disabled={!isValid}
                              backgroundColor={isValid ? AppColors.blueText : AppColors.borderColor}
                              textColor={'white'}
                              paddingVertical={12}
                              paddingHorizontal={16}
                              style={{ marginTop: normalizeHeight(12), borderRadius: normalizeFont(8) }}
                              fontSize={15} fontType={'bold'}              />

              {/* small helper / validation */}
              {!isValid && (
                <CustomText
                  fontSize={11}
                  fontType="regular"
                  text="Please fill required fields and ensure passwords match (min 6 chars)."
                  color={AppColors.placeholder}
                  style={{ marginTop: normalizeHeight(8), textAlign: 'center' }}
                />
              )}
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.45)',
  },
  safeArea: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  keyboardAvoid: {
    flex: 1,
  },
  container: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: normalizeWidth(18),
  },
  popup: {
    backgroundColor: '#fff',
    borderRadius: normalizeWidth(12),
    padding: normalizeWidth(18),
    elevation: 12,
    shadowColor: '#000',
    shadowOpacity: 0.12,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    alignSelf: 'center',
    minHeight: normalizeHeight(500), 
  },
  closeBtn: {
    position: 'absolute',
    right: normalizeWidth(10),
    top: normalizeHeight(10),
    zIndex: 5,
  },
  logo: {
    width: normalizeWidth(182),
    height: normalizeWidth(48),
    alignSelf: 'center',
  },
  input: {
    backgroundColor: '#F2F8FF',
    borderRadius: normalizeFont(8),
    paddingHorizontal: normalizeWidth(12),
    paddingVertical: normalizeHeight(10),
    marginTop: normalizeHeight(10),
    borderWidth: 1,
    borderColor: '#E6F0FF',
    color: AppColors.black,
    fontSize: normalizeFont(14),
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: normalizeHeight(10),
  },
  inputWithIcon: {
    flex: 1,
    backgroundColor: '#F2F8FF',
    borderRadius: normalizeFont(8),
    paddingHorizontal: normalizeWidth(12),
    paddingVertical: normalizeHeight(10),
    borderWidth: 1,
    borderColor: '#E6F0FF',
    color: AppColors.black,
    fontSize: normalizeFont(14),
  },
  eyeBtn: {
    marginLeft: normalizeWidth(8),
    padding: normalizeWidth(8),
  },
  phoneRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: normalizeHeight(10),
  },
  countryPicker: {
    flexDirection: 'row',
    alignItems: 'center',
    width: normalizeWidth(110),
    justifyContent: 'space-between',
    backgroundColor: '#F2F8FF',
    borderRadius: normalizeFont(8),
    paddingHorizontal: normalizeWidth(10),
    paddingVertical: normalizeHeight(10),
    borderWidth: 1,
    borderColor: '#E6F0FF',
  },
  phoneInput: {
    flex: 1,
    marginLeft: normalizeWidth(10),
    backgroundColor: '#F2F8FF',
    borderRadius: normalizeFont(8),
    paddingHorizontal: normalizeWidth(12),
    paddingVertical: normalizeHeight(10),
    borderWidth: 1,
    borderColor: '#E6F0FF',
    color: AppColors.black,
    fontSize: normalizeFont(14),
  },
});

export default RegisterModal;
