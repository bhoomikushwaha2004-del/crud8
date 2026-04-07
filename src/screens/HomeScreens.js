import {
  View,
  Text,
  FlatList,
  StyleSheet,
  Image,
  StatusBar,
  TouchableOpacity,
} from 'react-native';
import React, { useEffect, useState } from 'react';
import NoDataFound from '../screens/NoDataFound';
import { SafeAreaView } from 'react-native-safe-area-context';
import { getUsers } from '../services/userApi';
import HomeHeader from '../component/HomeHeader';
import { useNavigation, useRoute } from '@react-navigation/native';
import Loader from '../component/Loader';

export default function HomeScreens() {
  const [data, setData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [isLoader, setIsLoader] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  const route = useRoute();
  const navigation = useNavigation();

  const isChoice = route.params?.isChoice || [];
  const activeRoles = route.params?.activeRoles || [];

  useEffect(() => {
    getApi();
  }, []);

  // ✅ FIX 1: apply filter on data load
  useEffect(() => {
    if (data.length > 0) {
      applyFilter('');
    }
  }, [data]);

  // ✅ FIX 2: apply filter when filter changes
  useEffect(() => {
    applyFilter('');
  }, []);

  const getApi = async () => {
  try {
    setIsLoader(true);

    const result = await getUsers();

    console.log("API DATA 👉", result); // 👈 IMPORTANT

    if (result && result.length > 0) {
      setData(result);
      setFilteredData(result);
    } else {
      console.log("⚠️ EMPTY DATA");
    }

  } catch (error) {
    console.log("❌ API ERROR:", error);
  } finally {
    setIsLoader(false);
  }
};

  const onRefresh = async () => {
    setRefreshing(true);
    const result = await getUsers();
    setData(result);
    setFilteredData(result);
    setRefreshing(false);
  };

  // 👉 EDIT
  const updnvg = item => {
    navigation.navigate('Update', { item, mode: 'edit' });
  };

  // 👉 ADD (FIXED)
  const usrnvg = () => {
    navigation.navigate('Update', { mode: 'add' });
  };

  const applyFilter = input => {
    const filtered = data.filter(entry => {
      const handle =
        entry.name?.toLowerCase().includes(input.toLowerCase()) ||
        entry.email?.toLowerCase().includes(input.toLowerCase()) ||
        entry.role?.toLowerCase().includes(input.toLowerCase()) ||
        entry.status?.toLowerCase().includes(input.toLowerCase());

      const statusMatch =
        isChoice.length === 0 ||
        isChoice.includes('All') ||
        isChoice.includes(entry.status);

      const roleMatch =
        activeRoles.length === 0 ||
        activeRoles.includes('All') ||
        activeRoles.includes(entry.role);

      return handle && statusMatch && roleMatch;
    });

    setFilteredData(filtered);
  };

  const handleSearch = input => {
    applyFilter(input);
  };

  if (isLoader) {
    return <Loader />;
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle={'dark-content'} />

      <HomeHeader handleSearch={handleSearch} />

      {filteredData.length === 0 ? (
        <NoDataFound onReset={() => applyFilter('')} />
      ) : (
        <FlatList
          data={filteredData}
          keyExtractor={item => item.id}
          renderItem={({ item }) => (
            <GetUsers item={item} updnvg={updnvg} />
          )}
          refreshing={refreshing}
          onRefresh={onRefresh}
        />
      )}

      {/* ➕ BUTTON */}
      <TouchableOpacity style={styles.plsicon} onPress={usrnvg}>
        <Text style={styles.plstxt}>+</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const GetUsers = ({ item, updnvg }) => {
  return (
    <View>
      <View style={styles.item}>
        <Image style={styles.avatar} source={{ uri: item.avatar }} />

        <View style={{ flex: 1 }}>
          <Text style={styles.name}>{item.name}</Text>
          <Text>{item.role}</Text>
          <Text>{item.email}</Text>
          <Text>{item.status}</Text>
        </View>

        <TouchableOpacity onPress={() => updnvg(item)}>
          <Text style={{ fontSize: 30 }}>{'>'}</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.divider} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },

  item: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
  },

  avatar: {
    height: 60,
    width: 60,
    borderRadius: 30,
    marginRight: 10,
  },

  name: {
    fontWeight: 'bold',
  },

  divider: {
    height: 0.5,
    backgroundColor: 'grey',
  },

  plsicon: {
    position: 'absolute',
    bottom: 30,
    right: 20,
    backgroundColor: '#3D6E6E',
    height: 60,
    width: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
  },

  plstxt: {
    color: 'white',
    fontSize: 30,
  },
});