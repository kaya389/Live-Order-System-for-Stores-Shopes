import {useEffect, useState} from 'react';

import { StyleSheet, View, Text, Image, TouchableOpacity } from 'react-native';

import CustomerUI from './CustomerFace/CustomerUI';
import AdminPanel from './AdminFace/AdminPanel';

import kickMinimalIcon from '../../assets/images/kick-minimal-icon.jpeg';

export default function TabOneScreen() {
  const [pages, setPages] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [orderDone, setOrderDone] = useState(false);

  useEffect(()=>{
    const timer = setTimeout(()=>{
      setOrderDone(false);
    }, 7000);
    
    return ()=>clearTimeout(timer);
  }, [orderDone]);

  return (
    <>
    {!isAdmin?(
      !pages ?(
        <View style={styles.container}>
          <View style={styles.header}>
            <TouchableOpacity
              onPress={()=>{
                setIsAdmin(true);
              }}
            >
              <Text>admin?</Text>
            </TouchableOpacity>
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
          {orderDone && (
            <View
              style={{
                backgroundColor: '#231305',
                width: 350,
                height: 300,
                position: 'absolute',
                marginTop: '40%',
                marginLeft: '50%',
                transform: 'translateX(-50%)',
                borderWidth: 20, 
                borderColor: '#918c7a', 
                borderStyle: 'solid', 
              }}
            >
              <Text
                style={{
                  color: '#f7f1db',
                  paddingTop: 7,
                  fontSize: 25,
                  display: 'flex',
                  fontWeight: 'bold',
                  padding: 40
                }}
              >
                Your order forwarded to bar, we will let you know.
              </Text>
            </View>
          )}
        </View>
      )
      :
      (
        <View style={styles.container}>
          <CustomerUI setPages = {setPages} setOrderDone={setOrderDone}/>
        </View>
      )
    )
    :
    (
      <View>
        <AdminPanel/>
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
