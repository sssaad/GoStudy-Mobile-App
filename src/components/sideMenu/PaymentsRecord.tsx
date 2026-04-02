import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Linking,
  Modal,
} from 'react-native';

import {normalizeHeight} from '../../utils/CommonFunctions';
import Loader from '../common/reuseable/Loader';
import SimpleHeader from '../common/SimpleHeader';
import {PaymentServices} from '../../services/PaymentServices';
import {useUserContext} from '../../context/Context';

const tabs = ['Direct Payment', 'Subscription', 'Block Booking'];

const PaymentsRecord = ({onPressBack}: any) => {
  const {userInfo} = useUserContext();

  const [activeTab, setActiveTab] = useState(0);
  const [data, setData] = useState<any>([]);
  const [loading, setLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);

  const studentId = userInfo?.id;

  useEffect(() => {
    if (studentId) {
      loadData();
    }
  }, [activeTab, studentId]);

  const loadData = async () => {
    setLoading(true);
    setData([]);

    const res = await PaymentServices.getPayments(
      activeTab,
      studentId,
    );

    setData(res);
    setLoading(false);
  };

  const formatDate = (date: any) => {
    if (!date) return '-';

    const d =
      typeof date === 'number'
        ? new Date(date * 1000)
        : new Date(date);

    return d.toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <Loader loading={loading} />

      <SimpleHeader title="Payments" onPressBack={onPressBack} />

      <View style={styles.inner}>

        {/* HEADER */}
        <View style={styles.topBar}>
          <Text style={styles.title}>Payments</Text>

          <View style={styles.tabs}>
            {tabs.map((tab, i) => (
              <TouchableOpacity
                key={i}
                style={[
                  styles.tabBtn,
                  activeTab === i && styles.activeTab,
                ]}
                onPress={() => setActiveTab(i)}>
                <Text
                  style={{
                    color: activeTab === i ? '#2563EB' : '#6B7280',
                    fontSize: 12,
                  }}>
                  {tab}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* 🔵 DIRECT + BLOCK (UNCHANGED) */}
        {activeTab !== 1 && (
          <View style={styles.tableContainer}>
            <View style={styles.tableHeader}>
              <Text style={styles.headerCell}>ID</Text>
              <Text style={styles.headerCell}>Amount</Text>
              <Text style={styles.headerCell}>Date</Text>
              <Text style={styles.headerCell}>Sessions</Text>
              <Text style={styles.headerCell}>Status</Text>
            </View>

            {data.length > 0 ? (
              data.map((item: any, index: number) => {
                const isDirect = item.booking_id !== undefined;

                return (
                  <View key={index} style={styles.row}>
                    <Text style={styles.cell}>
                      {isDirect ? item.booking_id : item.id}
                    </Text>

                    <Text style={styles.cell}>
                      AED {isDirect ? item.booking_amount : item.price}
                    </Text>

                    <Text style={styles.cell}>
                      {formatDate(
                        isDirect
                          ? item.booking_createdAt
                          : item.createdAt,
                      )}
                    </Text>

                    <Text style={styles.cell}>
                      {isDirect
                        ? item.booking_sessions
                        : item.package}
                    </Text>

                    <Text style={styles.status}>
                      {isDirect
                        ? item.booking_status
                        : 'Active'}
                    </Text>
                  </View>
                );
              })
            ) : (
              <Text style={styles.empty}>No Payments Found</Text>
            )}
          </View>
        )}

        {/* 🟣 SUBSCRIPTION (ONLY UI CHANGED) */}
        {activeTab === 1 && (
          <>
            {data.length > 0 ? (
              <View style={styles.subscriptionCardNew}>

                {/* TOP */}
                <View style={styles.subTopRow}>
                  <View>
                    <Text style={styles.planTitle}>
                      {data[0]?.package_name?.split('•')[0]}
                    </Text>
                    <Text style={styles.planPrice}>
                      {data[0]?.package_price} AED / month
                    </Text>
                  </View>

                  <TouchableOpacity
                    style={styles.manageBtn}
                    onPress={() => setShowModal(true)}>
                    <Text style={styles.manageText}>
                      Manage Subscription
                    </Text>
                  </TouchableOpacity>
                </View>

                {/* BOXES */}
                <View style={styles.subRow}>
                  <View style={styles.subBox}>
                    <Text style={styles.label}>PRICE</Text>
                    <Text style={styles.value}>
                      {data[0]?.package_price} AED
                    </Text>
                  </View>

                  <View style={styles.subBox}>
                    <Text style={styles.label}>NEXT BILLING</Text>
                    <Text style={styles.value}>
                      {formatDate(
                        data[0]?.stripe_subscription?.items?.data?.[0]?.current_period_end
                      )}
                    </Text>
                  </View>

                  <View style={styles.subBox}>
                    <Text style={styles.label}>PAYMENT METHOD</Text>
                    <Text style={styles.linkText}>Card</Text>
                  </View>
                </View>

                {/* INVOICE */}
                <Text style={styles.invoiceHeading}>
                  PREVIOUS INVOICES
                </Text>

                <View style={styles.invoiceRow}>
                  <View>
                    <Text style={{fontWeight: '600'}}>
                      {data[0]?.package_price} AED
                    </Text>

                    <Text style={{fontSize: 12, color: '#6B7280'}}>
                      {formatDate(data[0]?.purchase_date)}
                    </Text>
                  </View>

                  <TouchableOpacity
                    style={styles.downloadBtn}
                    onPress={() => {
                      const url = data[0]?.stripe_receipt_url;
                      if (url) Linking.openURL(url);
                    }}>
                    <Text style={styles.downloadText}>
                      Download ↓
                    </Text>
                  </TouchableOpacity>
                </View>

              </View>
            ) : (
              <Text style={styles.empty}>
                No Subscription Found
              </Text>
            )}
          </>
        )}

        {/* 🔥 MODAL (FIXED ONLY UI) */}
        <Modal visible={showModal} transparent animationType="fade">
          <View style={styles.modalOverlay}>
            <View style={styles.modalBox}>

              <TouchableOpacity
                style={styles.closeBtn}
                onPress={() => setShowModal(false)}>
                <Text style={{color: '#fff'}}>X</Text>
              </TouchableOpacity>

              <Text style={styles.modalTitle}>
                Manage Subscription
              </Text>

              <Text style={styles.modalSub}>
                This month’s sessions
              </Text>

              <View style={styles.progressHeader}>
                <Text>
                  {data[0]?.used_bookings} / {data[0]?.no_of_products}
                </Text>
              </View>

              <View style={styles.progressBar}>
                <View
                  style={[
                    styles.progressFill,
                    {
                      width: `${
                        (data[0]?.used_bookings /
                          data[0]?.no_of_products) *
                        100
                      }%`,
                    },
                  ]}
                />
              </View>

              <Text style={styles.remaining}>
                Remaining: {data[0]?.remaining_bookings}
              </Text>

              <View style={styles.modalBtns}>
                <TouchableOpacity style={styles.updateBtn}>
                  <Text style={{color: '#2563EB'}}>
                    Update Card
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.cancelBtn}>
                  <Text style={{color: '#fff'}}>
                    Cancel Plan
                  </Text>
                </TouchableOpacity>
              </View>

            </View>
          </View>
        </Modal>

      </View>
    </SafeAreaView>
  );
};

export default PaymentsRecord;

/* STYLES */
const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: '#F9FAFB'},
  inner: {padding: 15},

  topBar: {flexDirection: 'row', justifyContent: 'space-between'},
  title: {fontSize: 18, fontWeight: '600'},

  tabs: {
    flexDirection: 'row',
    backgroundColor: '#E5E7EB',
    borderRadius: 20,
    padding: 3,
  },

  tabBtn: {paddingHorizontal: 10, paddingVertical: 5},
  activeTab: {backgroundColor: '#fff', borderRadius: 20},

  tableContainer: {
    backgroundColor: '#fff',
    borderRadius: 10,
    marginTop: 10,
  },

  tableHeader: {
    flexDirection: 'row',
    backgroundColor: '#F3F4F6',
    paddingVertical: 10,
  },

  headerCell: {flex: 1, textAlign: 'center'},
  row: {flexDirection: 'row', paddingVertical: 12},
  cell: {flex: 1, textAlign: 'center'},
  status: {flex: 1, textAlign: 'center', color: 'green'},
  empty: {textAlign: 'center', marginTop: 30},

  subscriptionCardNew: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 15,
    marginTop: 10,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },

  subTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  planTitle: {fontWeight: '600'},
  planPrice: {color: '#6B7280'},

  manageBtn: {
    borderWidth: 1,
    borderColor: '#2563EB',
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },

  manageText: {color: '#2563EB', fontSize: 12},

  subRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 15,
  },

  subBox: {
    width: '32%',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 10,
    padding: 10,
  },

  label: {fontSize: 10, color: '#6B7280'},
  value: {fontWeight: '600'},
  linkText: {color: '#2563EB'},

  invoiceHeading: {marginTop: 15, fontWeight: '600'},

  invoiceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 10,
    padding: 10,
  },

  downloadBtn: {
    borderWidth: 1,
    borderColor: '#2563EB',
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },

  downloadText: {color: '#2563EB'},

  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },

  modalBox: {
    width: '85%',
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
  },

  closeBtn: {
    position: 'absolute',
    right: 10,
    top: 10,
    backgroundColor: '#2563EB',
    width: 25,
    height: 25,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },

  modalTitle: {fontSize: 16, fontWeight: '600'},
  modalSub: {fontSize: 12, color: '#6B7280'},

  progressHeader: {marginTop: 5},
  progressBar: {
    height: 5,
    backgroundColor: '#E5E7EB',
    marginTop: 5,
    borderRadius: 10,
  },
  progressFill: {
    height: 5,
    backgroundColor: '#2563EB',
    borderRadius: 10,
  },

  remaining: {fontSize: 12, marginTop: 5},

  modalBtns: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 15,
  },

  updateBtn: {
    borderWidth: 1,
    borderColor: '#2563EB',
    padding: 10,
    borderRadius: 20,
    width: '48%',
    alignItems: 'center',
  },

  cancelBtn: {
    backgroundColor: '#EF4444',
    padding: 10,
    borderRadius: 20,
    width: '48%',
    alignItems: 'center',
  },
});