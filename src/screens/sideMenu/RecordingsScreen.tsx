// ✅ SAME FILE — ONLY NORMALIZE APPLIED (NOTHING REMOVED)

import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  FlatList,
  SafeAreaView,
  TouchableOpacity,
  TextInput,
  StyleSheet,
  Image,
  Modal,
  Alert,
  PermissionsAndroid,
  Platform,
} from 'react-native';
import Video from 'react-native-video';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import LinearGradient from 'react-native-linear-gradient';
import RNFS from 'react-native-fs';

import SimpleHeader from '../../components/common/SimpleHeader';
import {recordingsService} from '../../services/RecordingServices';
import {postRequest} from '../../services/NetworkServices';
import {useUserContext} from '../../context/Context';

// 👇 ALREADY PRESENT (GOOD)
import {
  normalizeHeight,
  normalizeWidth,
  normalizeFont,
} from '../../utils/CommonFunctions';

const RecordingsScreen = ({navigation}: any) => {
  const {userInfo} = useUserContext();

  const [data, setData] = useState<any[]>([]);
  const [filtered, setFiltered] = useState<any[]>([]);
  const [search, setSearch] = useState('');
  const [selectedVideo, setSelectedVideo] = useState<any>(null);

  const getStudentIdFromParent = async (userId: number) => {
    try {
      let {data: response} = await postRequest(
        'get_parent_requests',
        {
           parentid: userId,
        },
      );

      console.log('PARENT API:', response);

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

  useEffect(() => {
    const init = async () => {
      if (!userInfo) return;

      let idToUse = userInfo.id;

      if (userInfo.roleid === 4) {
        const studentId = await getStudentIdFromParent(userInfo.id);

        if (studentId) {
          idToUse = studentId;
        } else {
          console.log('No student found for parent');
          return;
        }
      }

      loadData(idToUse);
    };

    init();
  }, [userInfo]);

  const loadData = async (id: number) => {
    const res = await recordingsService(id);
    if (res?.statusCode === 200) {
      setData(res.data);
      setFiltered(res.data);
    }
  };

  const handleSearch = (text: string) => {
    setSearch(text);

    if (!text) {
      setFiltered(data);
      return;
    }

    const val = text.toLowerCase();

    const result = data.filter((item: any) => {
      const name =
        `${item?.teacher?.firstName ?? ''} ${
          item?.teacher?.lastName ?? ''
        }`.toLowerCase();

      return name.includes(val);
    });

    setFiltered(result);
  };

  const formatTime = (time: string) => {
    if (!time) return '';
    const [hour, minute] = time.split(':');
    let h = parseInt(hour);
    const ampm = h >= 12 ? 'PM' : 'AM';
    h = h % 12;
    h = h === 0 ? 12 : h;
    return `${h}:${minute} ${ampm}`;
  };

  const requestPermission = async () => {
    if (Platform.OS === 'android') {
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE,
      );
      return granted === PermissionsAndroid.RESULTS.GRANTED;
    }
    return true;
  };

  const downloadVideo = async (url: string) => {
    try {
      const hasPermission = await requestPermission();

      if (!hasPermission) {
        Alert.alert('Permission Denied');
        return;
      }

      const fileName = `recording_${Date.now()}.mp4`;
      const path = `${RNFS.DownloadDirectoryPath}/${fileName}`;

      const download = RNFS.downloadFile({
        fromUrl: url,
        toFile: path,
      });

      await download.promise;

      await RNFS.scanFile(path);

      Alert.alert('Success', 'Saved to Gallery 🎉');
    } catch (e) {
      console.log(e);
      Alert.alert('Error', 'Download failed');
    }
  };

  const renderItem = ({item}: any) => {
    return (
      <View style={styles.card}>
        <View style={styles.top}>
          <View style={styles.subjectRow}>
            <Text style={styles.subjectText}>{item?.subject}</Text>

            <TouchableOpacity
              style={styles.playSmall}
              onPress={() => setSelectedVideo(item)}>
              <Icon name="play" size={normalizeFont(14)} color="#000" />
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.teacherRow}>
          <Image
            source={{
              uri:
                item?.teacher?.profileImage ||
                'https://i.pravatar.cc/100',
            }}
            style={styles.avatar}
          />
          <Text style={styles.teacherName}>
            {item?.teacher?.firstName} {item?.teacher?.lastName}
          </Text>
        </View>

        <View style={styles.tagRow}>
          <View style={styles.tag}>
            <Text style={{fontSize: normalizeFont(12)}}>
              Date: {item?.bookdate}
            </Text>
          </View>

          <View style={styles.tag}>
            <Text style={{fontSize: normalizeFont(12)}}>
              Time: {formatTime(item?.slot_start)}
            </Text>
          </View>
        </View>

        <View style={styles.tag}>
          <Text style={{fontSize: normalizeFont(12)}}>
            Duration: 60 min
          </Text>
        </View>

        <TouchableOpacity
          style={styles.playBtn}
          onPress={() => setSelectedVideo(item)}>
          <Text style={styles.playText}>Click to play</Text>
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <SimpleHeader
        title="Recordings"
        onPressBack={() => navigation.goBack()}
      />

      {/* ✅ FIXED */}
      <View style={{padding: normalizeWidth(15)}}>
        <View style={styles.topRow}>
          <Text style={styles.count}>{data.length} recordings</Text>

          <TextInput
            placeholder="Search..."
            value={search}
            onChangeText={handleSearch}
            placeholderTextColor="#888"
            style={styles.search}
          />
        </View>

        <FlatList
          data={filtered}
          renderItem={renderItem}
          keyExtractor={(item, index) => index.toString()}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{paddingBottom: normalizeHeight(80)}}
        />
      </View>

      <Modal visible={!!selectedVideo} transparent animationType="fade">
        <View style={styles.modal}>
          <View style={styles.modalBox}>
            <LinearGradient
              colors={['#4A90E2', '#357ABD']}
              style={styles.modalHeader}>
              <View>
                <Text style={{color: '#fff', fontWeight: '600'}}>
                  {selectedVideo?.subject}
                </Text>

                <Text style={{color: '#fff', fontSize: normalizeFont(12)}}>
                  {selectedVideo?.bookdate} |{' '}
                  {formatTime(selectedVideo?.slot_start)}
                </Text>
              </View>

              <TouchableOpacity onPress={() => setSelectedVideo(null)}>
                <Icon name="close" size={normalizeFont(20)} color="#fff" />
              </TouchableOpacity>
            </LinearGradient>

            <Video
              source={{uri: selectedVideo?.s3_url}}
              style={{width: '100%', height: normalizeHeight(200)}}
              controls
            />

            <TouchableOpacity
              style={styles.downloadBtn}
              onPress={() => downloadVideo(selectedVideo?.s3_url)}>
              <Text style={{color: '#fff', fontSize: normalizeFont(13)}}>
                Download Video
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

export default RecordingsScreen;

const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: '#F5F7FB'},

  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: normalizeHeight(15),
    alignItems: 'center',
  },

  count: {fontWeight: '800', fontSize: normalizeFont(12)},

  search: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: normalizeWidth(10),
    paddingHorizontal: normalizeWidth(12),
    paddingVertical: normalizeHeight(4),
    width: normalizeWidth(180),
    fontSize: normalizeFont(12),
  },

  card: {
    backgroundColor: '#fff',
    borderRadius: normalizeWidth(16),
    padding: normalizeWidth(12),
    marginBottom: normalizeHeight(15),
  },

  top: {
    height: normalizeHeight(130),
    backgroundColor: '#E5EAF3',
    borderRadius: normalizeWidth(14),
    justifyContent: 'center',
    paddingHorizontal: normalizeWidth(10),
  },

  subjectRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#4A90E2',
    borderRadius: normalizeWidth(10),
    paddingHorizontal: normalizeWidth(12),
    paddingVertical: normalizeHeight(5),
    alignItems: 'center',
    marginTop: normalizeHeight(80),
  },

  subjectText: {color: '#fff', fontSize: normalizeFont(12)},

  playSmall: {
    backgroundColor: '#fff',
    padding: normalizeWidth(4),
    borderRadius: normalizeWidth(12),
  },

  teacherRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: normalizeHeight(10),
  },

  avatar: {
    width: normalizeWidth(26),
    height: normalizeWidth(26),
    borderRadius: normalizeWidth(20),
    marginRight: normalizeWidth(8),
  },

  teacherName: {fontWeight: '600', fontSize: normalizeFont(13)},

  tagRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  tag: {
    backgroundColor: '#e0f2fe',
    paddingHorizontal: normalizeWidth(10),
    paddingVertical: normalizeHeight(7),
    borderRadius: normalizeWidth(20),
    marginRight: normalizeWidth(5),
    marginTop: normalizeHeight(17),
  },

  playBtn: {
    backgroundColor: '#4A90E2',
    marginTop: normalizeHeight(12),
    paddingVertical: normalizeHeight(10),
    borderRadius: normalizeWidth(10),
    alignItems: 'center',
  },

  playText: {color: '#fff', fontWeight: '700', fontSize: normalizeFont(13)},

  modal: {
    flex: 1,
    backgroundColor: '#00000099',
    justifyContent: 'center',
    padding: normalizeWidth(20),
   
  },

  modalBox: {
    backgroundColor: '#fff',
    borderRadius: normalizeWidth(14),
    overflow: 'hidden',
    
  },

  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: normalizeWidth(12),
    alignItems: 'center',
  },

  sectionTitle: {
    fontWeight: '700',
    marginBottom: normalizeHeight(10),
  },

  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: normalizeHeight(10),
  },

  detailLabel: {color: '#888'},
  detailValue: {fontWeight: '600'},

  downloadBtn: {
    backgroundColor: '#28C76F',
    padding: normalizeHeight(12),
    alignItems: 'center',
  },
});