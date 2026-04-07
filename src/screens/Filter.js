import { useNavigation, useRoute } from '@react-navigation/native';
import { useState } from 'react';
import {
  Image,
  Modal,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

export default function Filter() {
  const [showModal, setShowModal] = useState(false);
  const navigation = useNavigation();

  const [isActive, setIsActive] = useState({
    All: false,
    Active: false,
    Inactive: false,
  });

  const route = useRoute();
  const [selectedRoles, setSelectedRoles] = useState(
    route.params?.activeRoles || [],
  );

  const isChoice = isActive.All
    ? ['All']
    : Object.keys(isActive).filter(item => isActive[item] && item !== 'All');

  const showView = isChoice.length > 0 || selectedRoles.length > 0;

  const clearfn = () => {
    setIsActive({
      All: false,
      Active: false,
      Inactive: false,
    });
    setSelectedRoles([]);
    setShowModal(false);
  };

  return (
    <>
      <View>
        <StatusBar barStyle={'dark-content'} />
        <View style={styles.content}>
          <Text>Role</Text>
          <TouchableOpacity
            style={styles.btn}
            onPress={() => navigation.navigate('Role', { navigation })}
          >
            <Text style={styles.txt}>Select</Text>
            <Text style={styles.arrow}>{'>'}</Text>
          </TouchableOpacity>
        </View>

        {/* selected roles */}
        {selectedRoles.length > 0 && (
          <View style={styles.content}>
            <Text> Selected Roles:</Text>
            <View style={styles.btn}>
              <Text style={{ color: 'white', marginLeft: 10 }}>
                {selectedRoles.join(', ')}{' '}
              </Text>
            </View>
          </View>
        )}
        <View
          style={{
            height: 1,
            borderWidth: 0.5,
            width: 300,
            marginLeft: 40,
            marginTop: 10,
            borderColor: 'grey',
          }}
        />

        {/* status */}
        <View style={styles.content}>
          <Text>Status</Text>
          <TouchableOpacity
            style={styles.btn}
            onPress={() => setShowModal(true)}
          >
            <Text style={styles.txt}>Select</Text>
            <Text style={styles.arrow}>{'>'}</Text>
          </TouchableOpacity>

          {/* selected status */}
          {isChoice.length > 0 && (
            <View>
              <Text>Selected Status:</Text>
              <View style={styles.btn}>
                <Text style={styles.txt}>{isChoice} </Text>
              </View>
            </View>
          )}
        </View>
      </View>

      {/* Modal View */}
      <View>
        <Modal visible={showModal} transparent={true} animationType="slide">
          <View style={{ flex: 1, opacity: 0.9, backgroundColor: 'black' }}>
            <TouchableOpacity
              style={styles.closebtn}
              onPress={() => setShowModal(false)}
            >
              <Image
                source={require('../assests/close.png')}
                style={{ height: 40, width: 30, marginLeft: 8, marginTop: 6 }}
              />
            </TouchableOpacity>

            {/* Radio button */}
            <View style={styles.bottomView}>
              {/* ALL */}
              <TouchableOpacity
                style={styles.slctedRadio}
                onPress={() => {
                  const value = !isActive.All;

                  setIsActive({
                    All: value,
                    Active: value,
                    Inactive: value,
                  });
                }}
              >
                <Text style={styles.statustxt}>All</Text>
                <View style={styles.radio}>
                  {isActive.All && <View style={styles.radiobg}></View>}
                </View>
              </TouchableOpacity>

              {/* ACTIVE */}
              <TouchableOpacity
                style={styles.slctedRadio}
                onPress={() => {
                  setIsActive(prev => ({
                    ...prev,
                    Active: !prev.Active,
                  }));
                }}
              >
                <Text style={styles.statustxt}>Active</Text>
                <View style={styles.radio}>
                  {isActive.Active && <View style={styles.radiobg}></View>}
                </View>
              </TouchableOpacity>

              {/* INACTIVE */}
              <TouchableOpacity
                style={styles.slctedRadio}
                onPress={() => {
                  setIsActive(prev => ({
                    ...prev,
                    Inactive: !prev.Inactive,
                  }));
                }}
              >
                <Text style={styles.statustxt}>Inactive</Text>
                <View style={styles.radio}>
                  {isActive.Inactive && <View style={styles.radiobg}></View>}
                </View>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>
      </View>

      {/* View clear and save button */}
      {showView && (
        <View style={styles.choiceView}>
          <TouchableOpacity style={styles.choicebtn} onPress={clearfn}>
            <Text
              style={{
                color: 'white',
                textAlign: 'center',
                marginTop: 10,
                fontSize: 15,
              }}
            >
              Clear
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.savebtn}
            onPress={() => {
              const finalStatus = isActive.All
                ? ['All']
                : Object.keys(isActive).filter(
                    item => isActive[item] && item !== 'All',
                  );

              navigation.navigate({
                name: 'HomeScreens',
                params: {
                  activeRoles: selectedRoles,
                  isChoice: finalStatus,
                },
                merge: true,
              });
            }}
          >
            <Text
              style={{
                color: 'white',
                textAlign: 'center',
                marginTop: 10,
                fontSize: 15,
              }}
            >
              Save
            </Text>
          </TouchableOpacity>
        </View>
      )}

      {/* </View> */}
    </>
  );
}

const styles = StyleSheet.create({
  content: {
    justifyContent: 'center',
    marginLeft: 30,
    marginTop: 20,
  },
  btn: {
    borderWidth: 1,
    height: 40,
    width: 320,
    borderRadius: 100,
    backgroundColor: 'rgba(61, 110, 110, 0.6)',
    borderColor: 'pink',
    flexDirection: 'row',
    elevation: 9,
    marginTop: 10,
  },
  txt: {
    color: 'white',
    margin: 10,
  },
  arrow: {
    fontSize: 30,
    color: 'white',
    marginLeft: 230,
    marginBottom: 10,
  },
  bottomView: {
    height: 150,
    width: '100%',
    backgroundColor: 'rgba(61, 110, 110, 0.6)',
    marginTop: 0,
    borderRadius: 30,
  },
  statustxt: {
    margin: 10,
    color: 'white',
    marginLeft: 20,
    marginTop: 15,
  },
  closebtn: {
    height: 50,
    width: 50,
    color: 'white',
    borderWidth: 1,
    backgroundColor: 'white',
    borderRadius: 50,
    marginTop: 680,
    marginLeft: 170,
    marginBottom: 20,
  },
  choiceView: {
    height: 100,
    width: '100%',
    backgroundColor: 'rgba(61, 110, 110, 0.6)',
    marginTop: 360,
    borderRadius: 20,
    flexDirection: 'row',
    // elevation:
  },
  choicebtn: {
    borderWidth: 1,
    height: 50,
    width: 150,
    borderRadius: 30,
    borderColor: 'white',
    marginTop: 20,
    marginLeft: 10,
    marginRight: 40,
  },
  savebtn: {
    borderWidth: 1,
    height: 50,
    width: 150,
    borderRadius: 30,
    borderColor: 'white',
    marginTop: 20,
    marginLeft: 10,
    marginRight: 40,
    backgroundColor: 'rgba(19, 108, 130, 0.6)',
  },
  radio: {
    width: 30,
    height: 30,
    borderColor: 'rgb(250, 246, 246)',
    borderRadius: 30,
    borderWidth: 2,
    marginLeft: 280,
    marginTop: 10,
    marginRight: 20,
  },
  slctedRadio: {
    flexDirection: 'row',
  },
  radiobg: {
    backgroundColor: '#b1aace7a',
    height: 18,
    width: 18,
    margin: 4,
    borderRadius: 30,
  },
});
