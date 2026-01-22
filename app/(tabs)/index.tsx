import {useState} from 'react';

import { StyleSheet, View, Text, Image, TouchableOpacity } from 'react-native';

import { CustomerUI } from './CustomerUI';

import kickMinimalIcon from '../../assets/images/kick-minimal-icon.jpeg';

export default function TabOneScreen() {
  const [pages, setPages] = useState(false);
  return (
    <>
    {!pages ?(
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity>admin?</TouchableOpacity>
      </View>
      <View style={styles.presentContainer}>
        <Text style={styles.title}>Welcome to Kinetick Kick</Text>
        <Image style={styles.image} source={kickMinimalIcon}/>
      </View>
      <View style={styles.bottom}>
        <TouchableOpacity
          onPress={()=>setPages(true)}
        >
        →
        </TouchableOpacity>
      </View>
    </View>
    ):
    (
      <View style={styles.container}>
        <CustomerUI />
      </View>
    )
    }
    </>
  );
}

const styles = StyleSheet.create({
  presentContainer: {
    flex: 3,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 40,
    display: 'flex',
    fontWeight: 'bold',
    alignItems: 'center',
    justifyContent: 'center',
    paddingLeft: 50
  },
  image: {
    height: 250,
    width: 250,
  },
  header: {
    flex: 1
  },
  bottom: {
    flex: 1,
    display: 'flex',
    alignItems: 'flex-end',
    fontSize: 100
  },
  container: {
    flex: 1,
    overflow: 'hidden',

  }
});
