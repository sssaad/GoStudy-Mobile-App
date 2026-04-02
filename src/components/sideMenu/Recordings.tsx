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
    {/* <Text style={styles.headerCell}>Booking ID</Text>
    <Text style={styles.headerCell}>Amount</Text>
    <Text style={{...styles.headerCell, width: normalizeWidth(90)}}>
      Created Date
    </Text>
    <Text style={styles.headerCell}>Session Count</Text>
    <Text style={styles.headerCell}>Status</Text> */}
  </View>
));
const RenderItem = memo(({item}: {item: IPaymentRecord}) => (
  <View style={styles.card}>
    <View style={styles.cardHeader}>
      <CustomText
        fontSize={18}
        fontType="bold"
        color={AppColors.black} // use your theme color
        text={`Booking ID: ${item.bookingid}`}
      />

      <View style={styles.statusContainer}>
        <View style={styles.statusDot} />
        <Text style={styles.statusText}>Active</Text>
      </View>
    </View>
    <View style={{flexDirection: 'row'}}>
      <Text style={styles.amountText}>Amount: </Text>
      <Text style={styles.AEDText}>AED {item.amount}</Text>
    </View>
    <Text style={styles.metaText}>Created: {item.createddate}</Text>
    <Text style={styles.metaText}>Sessions: {item.sessionscount}</Text>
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
          contentContainerStyle={{
            paddingBottom: normalizeHeight(140),
          }}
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
  card: {
    marginVertical: 5,
    backgroundColor: AppColors.white,
    borderRadius: 10,
    padding: 15,
    marginBottom: 15,
    marginHorizontal: 5,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 4,
    shadowOffset: {width: 0, height: 2},
    elevation: 4,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  statusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#D4FCE3', // light green background
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 20,
  },
  statusDot: {
    width: 8,
    height: 8,
    backgroundColor: 'green',
    borderRadius: 50,
    marginRight: 5,
  },
  statusText: {
    fontSize: 13,
    color: 'green',
  },
  amountText: {
    fontSize: 14,
    fontWeight: '400',
    color: '#8c8c8c',
    marginBottom: 4,
  },
  AEDText: {
    fontSize: 14,
    fontWeight: '600',
    color: AppColors.black,
    marginBottom: 4,
  },
  metaText: {
    fontSize: 13,
    fontWeight: '400',
    color: '#8c8c8c', // gray text
    marginBottom: 2,
  },
});

export default PaymentsRecord;
