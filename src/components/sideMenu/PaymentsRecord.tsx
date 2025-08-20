import React, {memo} from 'react';
import {
  View,
  Text,
  FlatList,
  ScrollView,
  StyleSheet,
  SafeAreaView,
} from 'react-native';
import {
  normalizeFont,
  normalizeHeight,
  normalizeWidth,
} from '../../utils/CommonFunctions';
import {AppColors} from '../../constants/AppColors';
import {IPaymentRecord} from '../../@types/ApiInterfaces/ISideMenu';
import Loader from '../common/reuseable/Loader';
import SimpleHeader from '../common/SimpleHeader';
import {IsimpleHeader} from '../../@types/CommonTypes';
import CustomText from '../common/reuseable/CustomText';

interface Iprops extends IsimpleHeader {
  loading: boolean;
  list: IPaymentRecord[];
}

const RenderHeader = memo(() => (
  <View style={styles.row}>
    <Text style={styles.headerCell}>Booking ID</Text>
    <Text style={styles.headerCell}>Amount</Text>
    <Text style={{...styles.headerCell, width: normalizeWidth(90)}}>
      Created Date
    </Text>
    <Text style={styles.headerCell}>Session Count</Text>
    <Text style={styles.headerCell}>Status</Text>
  </View>
));
const RenderItem = memo(({item}: {item: IPaymentRecord}) => (
  <View
    style={{
      ...styles.row,
      paddingTop: normalizeHeight(15),
      paddingBottom: normalizeHeight(10),
      alignItems: 'center',
    }}>
    <Text style={styles.cell} numberOfLines={1} ellipsizeMode="tail">
      {item.bookingid}
    </Text>
    <Text style={styles.cell} ellipsizeMode="tail">
      {item.amount}
    </Text>
    <Text
      style={{
        ...styles.cell,
        width: normalizeWidth(90),
        paddingHorizontal: normalizeWidth(5),
      }}>
      {item.createdby.replace(' ', '\n')}
    </Text>
    <Text style={styles.cell}>{item.sessionscount}</Text>
    <View
      style={{
        ...styles.cell,
        // backgroundColor: AppColors.lightBlueText,
        alignItems: 'center',
        flexDirection: 'row',
        borderRadius: 100,
        justifyContent: 'center',
        paddingVertical: normalizeHeight(3),
      }}>
      <View
        style={{
          width: normalizeWidth(8),
          height: normalizeWidth(8),
          backgroundColor: AppColors.lightBlueText,
          borderRadius: 100,
          marginRight: normalizeWidth(5),
        }}
      />
      <Text
        style={{
          fontSize: normalizeFont(13),
          color: AppColors.black,
        }}>
        {'Active'}
      </Text>
    </View>
  </View>
));

const PaymentsRecord = (props: Iprops) => {
  return (
    <SafeAreaView
      style={{
        flex: 1,
        backgroundColor: AppColors.parentbg,
      }}>
      <Loader loading={props.loading} isnotTransparent />
      <SimpleHeader title={'Payments'} onPressBack={props.onPressBack} />
      <View style={styles.container}>
        <CustomText
          fontSize={18}
          fontType="bold"
          text={`My Payments`}
          numberOfLines={1}
          color={AppColors.black}
          style={{
            marginBottom: normalizeHeight(30),
          }}
        />
        {props.list.length > 0 && <RenderHeader />}

        <FlatList
          data={props.list}
          renderItem={({item, index}) => {
            return <RenderItem item={item} />;
          }}
          keyExtractor={item => item.id}
          ListEmptyComponent={() => {
            return (
              <View
                style={{
                  width: '100%',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flex: 1,
                  marginTop: normalizeHeight(300),
                }}>
                <CustomText
                  fontSize={16}
                  fontType="semiBold"
                  text={`No payment records available.`}
                  numberOfLines={1}
                  color={AppColors.black}
                />
              </View>
            );
          }}
        />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 10,
  },
  row: {
    flexDirection: 'row',
    borderBottomWidth: 0.8,
    borderBottomColor: AppColors.borderColor,
  },
  headerCell: {
    width: normalizeWidth(80),
    fontWeight: 'bold',
    fontSize: normalizeFont(15),
    color: AppColors.mainHeading,
    textAlign: 'center',
    paddingBottom: normalizeHeight(15),
  },

  cell: {
    width: normalizeWidth(80),
    fontSize: normalizeFont(13),
    color: AppColors.black,
    textAlign: 'center',
  },
});

export default PaymentsRecord;
