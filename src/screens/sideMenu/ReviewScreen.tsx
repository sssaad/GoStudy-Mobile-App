// import React, {useEffect, useState} from 'react';
// import {
//   View,
//   FlatList,
//   StyleSheet,
//   Image,
//   ActivityIndicator,
//   TouchableOpacity,
//   Modal,
//   TextInput,
// } from 'react-native';
// import moment from 'moment';

// import SimpleHeader from '../../components/common/SimpleHeader';
// import CustomText from '../../components/common/reuseable/CustomText';
// import {reviewService} from '../../services/ReviewServices';
// import {useUserContext} from '../../context/Context';

// const ReviewScreen = ({navigation}: any) => {
//   const {userInfo} = useUserContext();

//   const [data, setData] = useState<any[]>([]);
//   const [loading, setLoading] = useState(false);

//   const [modalVisible, setModalVisible] = useState(false);
//   const [selectedItem, setSelectedItem] = useState<any>(null);
//   const [userRating, setUserRating] = useState(0);
//   const [reviewText, setReviewText] = useState('');

//   useEffect(() => {
//     const timer = setTimeout(() => {
//       if (userInfo?.id) getReviews();
//     }, 500);
//     return () => clearTimeout(timer);
//   }, []);

//   const getReviews = async () => {
//     try {
//       setLoading(true);
//       const res = await reviewService(Number(userInfo?.id));
//       if (res?.statusCode === 200) {
//         const rawData = res?.data?.session_data || [];

//         const formatted = rawData.map((item: any) => {
//           let rating = 0;
//           try {
//             const parsed = item?.ratingReview
//               ? JSON.parse(item.ratingReview)
//               : null;
//             rating = parsed?.rating || 0;
//           } catch (e) {}

//           return {...item, rating};
//         });

//         setData(formatted);
//       }
//     } finally {
//       setLoading(false);
//     }
//   };

//   const formatDate = (date: string) =>
//     moment(date).format('DD MMM YYYY'); // ✅ FIX

//   const renderStars = (rating: number, editable = false) =>
//     [1, 2, 3, 4, 5].map(i => (
//       <TouchableOpacity
//         key={i}
//         disabled={!editable}
//         onPress={() => editable && setUserRating(i)}>
//         <CustomText
//           text="★"
//           fontSize={26}
//           style={{
//             color: i <= rating ? '#f5b301' : '#ccc',
//             marginHorizontal: 3,
//           }}
//           fontType={'bold'}
//         />
//       </TouchableOpacity>
//     ));

//   const renderItem = ({item}: any) => {
//     const hasRating = item?.rating > 0;

//     return (
//       <View style={styles.rowContainer}>
//         {/* ID */}
//         <CustomText
//           text={item?.bookingid?.toString()}
//           style={styles.idText}
//           fontSize={12}
//           fontType={'bold'}
//         />

//         {/* TEACHER */}
//         <View style={styles.teacherBox}>
//           <Image source={{uri: item?.teacherimage}} style={styles.image} />
//           <View style={{marginLeft: 6, flex: 1}}>
//             <CustomText
//               text={item?.teachername}
//               fontType="semiBold"
//               fontSize={12}
//               numberOfLines={1}
//             />
//             <CustomText
//               text="Teacher"
//               fontSize={10}
//               color="#777"
//               fontType={'bold'}
//             />
//           </View>
//         </View>

//         {/* SUBJECT */}
//         <CustomText
//           text={item?.subjectname}
//           style={styles.subjectText}
//           fontSize={12}
//           fontType={'bold'}
//         />

//         {/* DATE */}
//         <View style={styles.dateBox}>
//           <CustomText
//             text={formatDate(item?.bookdate)}
//             fontSize={11}
//             fontType="semiBold"
//           />
//         </View>

//         {/* SLOT */}
//         <CustomText
//           text={`${item?.slot_start?.slice(0, 5)} - ${item?.slot_end?.slice(
//             0,
//             5,
//           )}`}
//           style={styles.slotText}
//           fontSize={11}
//           fontType={'bold'}
//         />

//         {/* BUTTON */}
//         <TouchableOpacity
//           style={[
//             styles.button,
//             {backgroundColor: hasRating ? '#2DA7E0' : '#2ECC71'},
//           ]}
//           onPress={() => {
//             setSelectedItem(item);
//             setUserRating(item?.rating || 0);
//             setReviewText('');
//             setModalVisible(true);
//           }}>
//           <CustomText
//             text={hasRating ? 'View' : 'Add'}
//             style={{color: '#fff'}}
//             fontType="bold"
//             fontSize={10}
//           />
//         </TouchableOpacity>
//       </View>
//     );
//   };

//   return (
//     <View style={styles.container}>
//       <SimpleHeader title="Reviews" onPressBack={() => navigation.goBack()} />

//       {loading ? (
//         <ActivityIndicator size="large" style={{marginTop: 20}} />
//       ) : (
//         <FlatList
//           data={data}
//           keyExtractor={(item, index) =>
//             item?.bookingid?.toString() || index.toString()
//           }
//           renderItem={renderItem}
//           ListHeaderComponent={
//             <View style={styles.headerRow}>
//               <CustomText text="ID" style={styles.idText} fontSize={12} fontType={'bold'} />
//               <CustomText text="Teacher" style={styles.teacherBox} fontSize={12} fontType={'bold'} />
//               <CustomText text="Subject" style={styles.subjectText} fontSize={12} fontType={'bold'} />
//               <CustomText text="Date" style={styles.dateBox} fontSize={12} fontType={'bold'} />
//               <CustomText text="Slot" style={styles.slotText} fontSize={12} fontType={'bold'} />
//               <CustomText text="Action" style={[styles.headerText, {flex: 0.8}]} fontSize={12} fontType={'bold'} />
//             </View>
//           }
//         />
//       )}

//       {/* MODAL (unchanged) */}
//       <Modal visible={modalVisible} transparent animationType="fade">
//         <View style={styles.modalOverlay}>
//           <View style={styles.modalBox}>
//             <View style={styles.modalHeader}>
//               <CustomText
//                 text="Rate & Review"
//                 fontType="semiBold"
//                 fontSize={16}
//                 style={{flex: 1, textAlign: 'center'}}
//               />
//               <TouchableOpacity
//                 onPress={() => setModalVisible(false)}
//                 style={{position: 'absolute', right: 0}}>
//                 <CustomText text="✕" fontSize={35} fontType={'bold'} />
//               </TouchableOpacity>
//             </View>

//             <View style={styles.modalTeacherRow}>
//               <Image
//                 source={{uri: selectedItem?.teacherimage}}
//                 style={styles.modalImage}
//               />
//               <View style={{marginLeft: 10}}>
//                 <CustomText
//                   text={selectedItem?.teachername}
//                   fontType="semiBold"
//                   fontSize={14}
//                 />
//                 <CustomText text="Teacher" fontSize={11} color="#777" fontType={'bold'} />
//               </View>
//             </View>

//             <CustomText
//               text={formatDate(selectedItem?.bookdate)}
//               style={{marginTop: 8}}
//               fontSize={12}
//               fontType={'bold'}
//             />

//             <CustomText
//               text={`${selectedItem?.slot_start?.slice(0, 5)} - ${selectedItem?.slot_end?.slice(0, 5)}`}
//               style={{marginTop: 4}}
//               fontSize={12}
//               fontType={'bold'}
//             />

//             <View style={{flexDirection: 'row', justifyContent: 'center', marginVertical: 12}}>
//               {renderStars(
//                 selectedItem?.rating || userRating,
//                 selectedItem?.rating === 0,
//               )}
//             </View>

//             <TextInput
//               placeholder="Write a review here..."
//               placeholderTextColor="#999"
//               multiline
//               value={reviewText}
//               onChangeText={setReviewText}
//               style={styles.textArea}
//             />
//           </View>
//         </View>
//       </Modal>
//     </View>
//   );
// };

// export default ReviewScreen;

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#f8fafc',
//     paddingHorizontal: 4,
//   },

//   headerRow: {
//     flexDirection: 'row',
//     padding: 10,
//     backgroundColor: '#e9f2ff',
//     borderRadius: 10,
//     marginBottom: 6,
//   },

//   headerText: {
//     fontSize: 12,
//     fontWeight: '700',
//     textAlign: 'center',
//   },

//   rowContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     padding: 12,
//     backgroundColor: '#fff',
//     marginBottom: 6,
//     borderRadius: 10,
//     gap: 6,
//   },

//   idText: {
//     flex: 0.5,
//     textAlign: 'center',
//   },

//   teacherBox: {
//     flex: 2,
//     flexDirection: 'row',
//     alignItems: 'center',
//   },

//   subjectText: {
//     flex: 1,
//   },

//   dateBox: {
//     flex: 1.5,
//     alignItems: 'center',
//     justifyContent: 'center',
//   },

//   slotText: {
//     flex: 1,
//     textAlign: 'center',
//   },

//   button: {
//     flex: 0.8,
//     paddingVertical: 6,
//     borderRadius: 20,
//     alignItems: 'center',
//   },

//   image: {
//     width: 30,
//     height: 30,
//     borderRadius: 20,
//   },

//   modalOverlay: {
//     flex: 1,
//     backgroundColor: 'rgba(0,0,0,0.5)',
//     justifyContent: 'center',
//   },

//   modalBox: {
//     backgroundColor: '#fff',
//     margin: 20,
//     padding: 15,
//     borderRadius: 12,
//   },

//   modalHeader: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     marginBottom: 10,
//   },

//   modalTeacherRow: {
//     flexDirection: 'row',
    
//     alignItems: 'center',
//   },

//   modalImage: {
//     width: 40,
//     height: 40,
//     borderRadius: 20,
//   },

//   textArea: {
//     borderWidth: 1,
//     borderColor: '#ddd',
//     borderRadius: 8,
//     height: 100,
//     padding: 10,
//     marginTop: 10,
//     textAlignVertical: 'top',
//   },
// });
import React, {useEffect, useState} from 'react';
import {
  View,
  FlatList,
  StyleSheet,
  Image,
  ActivityIndicator,
  TouchableOpacity,
  Modal,
  TextInput,
} from 'react-native';
import moment from 'moment';

import SimpleHeader from '../../components/common/SimpleHeader';
import CustomText from '../../components/common/reuseable/CustomText';
import {
  reviewService,
  teacherRatingService,
} from '../../services/ReviewServices';
import {useUserContext} from '../../context/Context';
import { postRequest } from '../../services/NetworkServices';

const ReviewScreen = ({navigation}: any) => {
  const {userInfo} = useUserContext();

  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const [modalVisible, setModalVisible] = useState(false);
  const [selectedItem, setSelectedItem] = useState<any>(null);

  const isTeacher = userInfo?.roleid === 2;

    const getStudentIdFromParent = async (userId: number) => {
    try {
      let {data: response} = await postRequest(
        'get_parent_requests',
        { parentid: userId },
      );

      const students = response?.data?.student_data;

      if (students && students.length > 0) {
        return students[0].userid;
      }

      return null;
    } catch (error) {
      console.log('Parent API error:', error);
      return null;
    }
  };

  // 🔥 UPDATED useEffect (ONLY CHANGE)
  useEffect(() => {
    const init = async () => {
      if (!userInfo) return;

      let idToUse = userInfo.id;

      if (userInfo.roleid === 4) {
        const studentId = await getStudentIdFromParent(userInfo.id);
        if (studentId) idToUse = studentId;
        else return;
      }

      getReviews(idToUse);
    };

    init();
  }, [userInfo]);

  // 🔥 UPDATED FUNCTION SIGNATURE
  const getReviews = async (id: number) => {
    try {
      setLoading(true);

      let res;

      if (isTeacher) {
        res = await teacherRatingService(Number(id));
      } else {
        res = await reviewService(Number(id));
      }

      if (res?.statusCode === 200) {
        const rawData = res?.data?.session_data || [];

        const formatted = rawData.map((item: any) => {
          let rating = 0;
          let feedbackData: any = null;

          try {
            if (isTeacher) {
              feedbackData = item?.performanceFeedback
                ? JSON.parse(item.performanceFeedback)
                : null;

              const grade = feedbackData?.final_class_grade;

              if (grade === 'Excellent') rating = 5;
              else if (grade === 'Good') rating = 4;
              else if (grade === 'Satisfactory') rating = 3;
            } else {
              const parsed = item?.ratingReview
                ? JSON.parse(item.ratingReview)
                : null;
              rating = parsed?.rating || 0;
            }
          } catch (e) {}

          return {...item, rating, feedbackData};
        });

        setData(formatted);
      }
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (date: string) =>
    moment(date).format('DD MMM YYYY');

  const renderItem = ({item}: any) => {
    const hasRating = item?.rating > 0;

    return (
      <View style={styles.rowContainer}>
        <CustomText
          text={item?.bookingid?.toString()}
          style={styles.idText}
          fontSize={12}
          fontType={'bold'}
        />

        <View style={styles.teacherBox}>
          <Image
            source={{
              uri: isTeacher ? item?.studentimage : item?.teacherimage,
            }}
            style={styles.image}
          />
          <View style={{marginLeft: 6, flex: 1}}>
            <CustomText
              text={isTeacher ? item?.studentname : item?.teachername}
              fontType="semiBold"
              fontSize={12}
              numberOfLines={1}
            />
            <CustomText
              text={isTeacher ? 'Student' : 'Teacher'}
              fontSize={10}
              color="#777"
              fontType={'bold'}
            />
          </View>
        </View>

        <CustomText
          text={item?.subjectname}
          style={styles.subjectText}
          fontSize={12}
          fontType={'bold'}
        />

        <View style={styles.dateBox}>
          <CustomText
            text={formatDate(item?.bookdate)}
            fontSize={11}
            fontType="semiBold"
          />
        </View>

        <CustomText
          text={`${item?.slot_start?.slice(0, 5)} - ${item?.slot_end?.slice(
            0,
            5,
          )}`}
          style={styles.slotText}
          fontSize={11}
          fontType={'bold'}
        />

        <TouchableOpacity
          style={[
            styles.button,
            {backgroundColor: hasRating ? '#2DA7E0' : '#2ECC71'},
          ]}
          onPress={() => {
            setSelectedItem(item);
            setModalVisible(true);
          }}>
          <CustomText
            text="View"
            style={{color: '#fff'}}
            fontType="bold"
            fontSize={10}
          />
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <SimpleHeader
        title={isTeacher ? 'Ratings' : 'Reviews'}
        onPressBack={() => navigation.goBack()}
      />

      {loading ? (
        <ActivityIndicator size="large" style={{marginTop: 20}} />
      ) : (
        <FlatList
          data={data}
          keyExtractor={(item, index) =>
            item?.bookingid?.toString() || index.toString()
          }
          renderItem={renderItem}

          
          ListHeaderComponent={
            <View style={styles.headerRow}>
              <CustomText text="ID" style={styles.idText} fontSize={12} fontType={'bold'} />

              <CustomText
                text={isTeacher ? 'Student' : 'Teacher'}
                style={styles.teacherBox}
                fontSize={12}
                fontType={'bold'}
              />

              <CustomText text="Subject" style={styles.subjectText} fontSize={12} fontType={'bold'} />

              <CustomText text="Date" style={styles.dateBox} fontSize={12} fontType={'bold'} />

              <CustomText text="Slot" style={styles.slotText} fontSize={12} fontType={'bold'} />

              <CustomText
                text="Action"
                style={styles.headerText}
                fontSize={12}
                fontType={'bold'}
              />
            </View>
          }
        />
      )}

      {/* MODAL */}
      <Modal visible={modalVisible} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalBox}>

            {/* HEADER + CLOSE */}
            <View style={{marginBottom: 10}}>
              <CustomText
                text={isTeacher ? 'Performance Review' : 'Rate & Review'}
                fontType="semiBold"
                fontSize={16}
                style={{textAlign: 'center'}}
              />

              <TouchableOpacity
                onPress={() => setModalVisible(false)}
                style={{position: 'absolute', right: 0, top: -5}}>
                <CustomText text="✕" fontSize={28} fontType={'bold'} />
              </TouchableOpacity>
            </View>

            {/* PROFILE */}
            <View style={styles.profileRow}>
              <Image
                source={{
                  uri: isTeacher
                    ? selectedItem?.studentimage
                    : selectedItem?.teacherimage,
                }}
                style={styles.modalImage}
              />

              <View style={{marginLeft: 10}}>
                <CustomText
                  text={
                    isTeacher
                      ? selectedItem?.studentname
                      : selectedItem?.teachername
                  }
                  fontType="semiBold"
                  fontSize={14}
                />
                <CustomText
                                  text={isTeacher ? 'Student' : 'Teacher'}
                                  fontSize={11}
                                  color="#777" fontType={'bold'}                />
              </View>

              <View style={{marginLeft: 'auto'}}>
                <CustomText text={formatDate(selectedItem?.bookdate)} fontSize={11} fontType={'bold'} />
                <CustomText
                                  text={`${selectedItem?.slot_start?.slice(0, 5)} - ${selectedItem?.slot_end?.slice(0, 5)}`}
                                  fontSize={11} fontType={'bold'}                />
              </View>
            </View>

      {/* TEACHER PERFORMANCE */}
{isTeacher && selectedItem?.feedbackData && (
  <View style={{marginTop: 10}}>
    {[
      {label: 'Punctuality', value: selectedItem.feedbackData?.punctuality},
      {label: 'Engagement', value: selectedItem.feedbackData?.engagement},
      {label: 'Behaviour', value: selectedItem.feedbackData?.behaviour},
      {label: 'Understanding', value: selectedItem.feedbackData?.understanding},
      {label: 'Lesson Grading', value: selectedItem.feedbackData?.final_class_grade},
    ].map((item, index) => (
      <View key={index} style={styles.feedbackRow}>
        <CustomText text={item.label} fontSize={12} fontType="bold" />
        <View style={styles.feedbackBox}>
          <CustomText text={item.value || '-'} fontSize={12} fontType={'bold'} />
        </View>
      </View>
    ))}

    <CustomText text="Feedback" fontSize={12} fontType="bold" style={{marginTop: 12}} />

    <View style={styles.feedbackBox}>
      <CustomText
        text={selectedItem.feedbackData?.teacher_feedback || '-'}
        fontSize={12}
        fontType={'bold'}
      />
    </View>
  </View>
)}

{/* ✅ STUDENT REVIEW */}
{!isTeacher && (
  <View style={{marginTop: 15}}>

    {/* STARS */}
    <View style={{flexDirection: 'row', justifyContent: 'center'}}>
      {[1, 2, 3, 4, 5].map(star => (
        <CustomText
              key={star}
              text={star <= selectedItem?.rating ? '★' : '☆'}
              fontSize={20}
              color={star <= selectedItem?.rating ? '#facc15' : '#ccc'}
              style={{ marginHorizontal: 2 }} fontType={'thin'}        />
      ))}
    </View>

    {/* REVIEW TEXT */}
    <CustomText
      text="Write a Review"
      fontSize={12}
      fontType="bold"
      style={{marginTop: 12}}
    />

    <View style={styles.feedbackBox}>
  <TextInput
    placeholder="Write your review..."
    placeholderTextColor="#9CA3AF"
    multiline
    style={{
      minHeight: 80,
      color: '#000',
      textAlignVertical: 'top', // 🔥 important Android ke liye
      padding: 0, // parent ka padding use kare
    }}
  />
</View>

  </View>
)}
          </View>
        </View>
      </Modal>
    </View>
  );
};

export default ReviewScreen;

const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: '#f8fafc', paddingHorizontal: 4},

  headerRow: {
    flexDirection: 'row',
    padding: 10,
    backgroundColor: '#e9f2ff',
    borderRadius: 10,
    marginBottom: 6,
    alignItems: 'center',
  },

  headerText: {
    flex: 0.8,
    textAlign: 'center',
    fontWeight: '700',
  },

  rowContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    backgroundColor: '#fff',
    marginBottom: 6,
    borderRadius: 10,
    gap: 6,
  },

  idText: {flex: 0.5, textAlign: 'center'},
  teacherBox: {flex: 2, flexDirection: 'row', alignItems: 'center'},
  subjectText: {flex: 1},
  dateBox: {flex: 1.5, alignItems: 'center'},
  slotText: {flex: 1, textAlign: 'center'},

  button: {
    flex: 0.8,
    paddingVertical: 6,
    borderRadius: 20,
    alignItems: 'center',
  },

  image: {width: 30, height: 30, borderRadius: 20},

  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
  },

  modalBox: {
    backgroundColor: '#fff',
    margin: 20,
    padding: 15,
    borderRadius: 12,
  },

  profileRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f1f5f9',
    padding: 10,
    borderRadius: 10,
  },

  modalImage: {width: 40, height: 40, borderRadius: 20},

  feedbackRow: {marginTop: 8},

  feedbackBox: {
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 6,
    padding: 10,
    marginTop: 4,
    backgroundColor: '#f9fafb',
  },
});