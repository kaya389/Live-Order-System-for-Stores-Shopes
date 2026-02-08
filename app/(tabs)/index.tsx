import { useEffect, useState } from 'react';

import { api } from '../services/_api';

import { Image, ImageBackground, SafeAreaView, StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import AdminPanel from './AdminFace/AdminPanel';
import CustomerUI from './CustomerFace/CustomerUI';

import background from '../../assets/images/background.png';
import kickMinimalIcon from '../../assets/images/kick-minimal-icon.png';

export default function TabOneScreen() {
  const [pages, setPages] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [orderDone, setOrderDone] = useState(false);
  const [openStore, setOpenStore] = useState(false);
  const [config, setConfig] = useState<any[]>([]);
  
  const fetchDays = async () => {
      try{
          const response = await api.get('/ShopConfig');
          setConfig(response.data);
      }
      catch(error){
          console.error(error);
      };
  };
  useEffect(()=>{
      fetchDays();
  }, []);

  const timeToMinutes = (timeString:string) => {
      const [hours, minutes] = timeString.split(':').map(Number);

      return (hours*60) + minutes;
  }

  useEffect(()=>{
      const controlOpen = ()=>{const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
          if (!config || config.length === 0) return;
          const today = days[new Date().getDay()];

          let i=0;

          while(i<config.length && config[i].dayName !== today){
              i++;
          }

          const now = new Date();
          const nowTotal = (now.getHours() * 60) + now.getMinutes();

          if(nowTotal>=timeToMinutes(config[i].startTime) || nowTotal<=timeToMinutes(config[i].endTime) &&
              config[i].isStoreOpen
          ){
              setOpenStore(true);
          }
          else{
              setOpenStore(false);
          }
      }

      controlOpen();

      const interval = setInterval(controlOpen, 300000);

      return ()=>clearInterval(interval);
  }, [config]);

  useEffect(()=>{
    const timer = setTimeout(()=>{
      setOrderDone(false);
    }, 7000);
    
    return ()=>clearTimeout(timer);
  }, [orderDone]);

  return (
    <>
    {!isAdmin?(
      <ImageBackground source={background} resizeMode='repeat'
        style={{
          justifyContent: 'center',
          overflow: 'hidden',
          flex: 1,
          backgroundRepeat: 'repeat'
        }}
      >
      {!pages ?(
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
            <Text style={styles.bottom}>→</Text>
            </TouchableOpacity>
          </View>
          {orderDone && (
            <View
              style={{
                backgroundColor: '#231305',
                width: 350,
                height: 300,
                position: 'absolute',
                top: 100,
                left: 50,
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
          <CustomerUI setPages = {setPages} setOrderDone={setOrderDone} openStore={openStore}/>
        </View>
        
      )}
      </ImageBackground>
    )
    :
    (
      <SafeAreaView style={styles.container}> 
        <AdminPanel openStore={openStore} setOpenStore={setOpenStore} fetchDays = {fetchDays} config={config}/>
        <StatusBar style="auto" />
      </SafeAreaView>
    )
    }
    </>
  );
}

const styles = StyleSheet.create({
  presentContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 0
  },
  title: {
    fontSize: 30,
    fontWeight: 'bold'
  },
  image: {
    height: 240,
    width: 90,
  },
  header: {
    flex: 1,
    top: 70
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
