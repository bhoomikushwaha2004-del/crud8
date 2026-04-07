import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  Image,
  ScrollView,
} from 'react-native';

import React from 'react';
import { Picker } from '@react-native-picker/picker';
import { Formik } from 'formik';
import * as Yup from 'yup';
import { useNavigation } from '@react-navigation/native';
import {
  createUser,
  updateUser as updateUserApi,
  deleteUser as deleteUserApi,
} from '../services/userApi';

export default function UserForm({ route }) {
  const navigation = useNavigation();

  const mode = route?.params?.mode || 'add'; // add | edit
  const item = route?.params?.item || null;

  // ✅ VALIDATION
  const validationSchema = Yup.object().shape({
    name: Yup.string().min(3, 'Min 3 chars').required('Required'),
    email: Yup.string().email('Invalid email').required('Required'),
    phone: Yup.string()
      .matches(/^[0-9]{10}$/, '10 digits only')
      .required('Required'),
    role: Yup.string().required('Required'),
    status: Yup.string().required('Required'),
  });

  // ✅ SUBMIT (ADD + UPDATE)
  const handleSubmitForm = async values => {
    try {
      if (mode === 'add') {
        await createUser(values);
      } else {
        await updateUserApi(item.id, values);
      }

      navigation.navigate('All Users');
    } catch (err) {
      console.log('ERROR:', err);
    }
  };

  // ✅ DELETE
  const handleDelete = async () => {
    try {
      await deleteUserApi(item.id);
      navigation.navigate('All Users');
    } catch (err) {
      console.log('DELETE ERROR:', err);
    }
  };

  return (
    <Formik
      initialValues={{
        name: item?.name || '',
        email: item?.email || '',
        phone: item?.phone || '',
        role: item?.role || '',
        status: item?.status || 'Active',
      }}
      validationSchema={validationSchema}
      onSubmit={handleSubmitForm}
      enableReinitialize
    >
      {({ handleChange, handleSubmit, values, errors, touched }) => (
        <View style={styles.container}>
          <StatusBar hidden={true} />

          {/* HEADER */}
          <View style={styles.headview}>
            <Text onPress={() => navigation.goBack()}>Cancel</Text>

            <Text style={styles.title}>
              {mode === 'add' ? 'Add User' : 'Edit User'}
            </Text>

            <TouchableOpacity style={styles.savebtn} onPress={handleSubmit}>
              <Text style={styles.saveText}>
                {mode === 'add' ? 'Save' : 'Update'}
              </Text>
            </TouchableOpacity>
          </View>

          <ScrollView>
            {/* AVATAR */}
            <View style={styles.avatarBox}>
              <Image
                source={{
                  uri:
                    item?.avatar ||
                    'https://cdn-icons-png.flaticon.com/512/149/149071.png',
                }}
                style={styles.avatar}
              />
            </View>

            {/* NAME */}
            <Text>Full Name</Text>
            <TextInput
              style={styles.input}
              value={values.name}
              onChangeText={handleChange('name')}
            />
            {touched.name && errors.name && (
              <Text style={styles.err}>{errors.name}</Text>
            )}

            {/* EMAIL */}
            <Text>Email</Text>
            <TextInput
              style={styles.input}
              value={values.email}
              onChangeText={handleChange('email')}
            />
            {touched.email && errors.email && (
              <Text style={styles.err}>{errors.email}</Text>
            )}

            {/* ROLE */}
            <View style={styles.row}>
              <Text>Role</Text>
              <View style={styles.dropdown}>
                <Picker
                  selectedValue={values.role}
                  onValueChange={handleChange('role')}
                >
                  <Picker.Item label="Administrative" value="Administrative" />
                  <Picker.Item label="Manager" value="Manager" />
                  <Picker.Item label="Intern" value="Intern" />
                </Picker>
              </View>
            </View>

            {/* PHONE */}
            <Text>Phone</Text>
            <TextInput
              style={styles.input}
              value={values.phone}
              onChangeText={handleChange('phone')}
            />
            {touched.phone && errors.phone && (
              <Text style={styles.err}>{errors.phone}</Text>
            )}

            {/* STATUS */}
            <View style={styles.row}>
              <Text>Status</Text>
              <View style={styles.dropdown}>
                <Picker
                  selectedValue={values.status}
                  onValueChange={handleChange('status')}
                >
                  <Picker.Item label="Active" value="Active" />
                  <Picker.Item label="Inactive" value="Inactive" />
                </Picker>
              </View>
            </View>

            {/* DELETE BUTTON (ONLY EDIT MODE) */}
            {mode === 'edit' && (
              <TouchableOpacity style={styles.deleteBtn} onPress={handleDelete}>
                <Text style={styles.deleteText}>Delete User</Text>
              </TouchableOpacity>
            )}
          </ScrollView>
        </View>
      )}
    </Formik>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },

  headview: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  title: { fontSize: 18, fontWeight: 'bold' },

  savebtn: {
    backgroundColor: 'blue',
    padding: 8,
    borderRadius: 8,
  },

  saveText: { color: 'white', fontWeight: 'bold' },

  input: {
    borderWidth: 1,
    borderColor: 'grey',
    borderRadius: 6,
    padding: 10,
    marginBottom: 10,
  },

  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 10,
  },

  dropdown: {
    borderWidth: 1,
    borderRadius: 6,
    width: 150,
  },

  avatarBox: {
    alignItems: 'center',
    marginVertical: 20,
  },

  avatar: {
    height: 100,
    width: 100,
    borderRadius: 50,
  },

  deleteBtn: {
    backgroundColor: 'red',
    padding: 12,
    borderRadius: 10,
    marginTop: 20,
  },

  deleteText: {
    color: 'white',
    textAlign: 'center',
    fontWeight: 'bold',
  },

  err: {
    color: 'red',
    marginBottom: 5,
  },
});