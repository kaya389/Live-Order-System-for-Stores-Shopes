import { Dispatch, SetStateAction, useEffect, useState } from 'react';

import { Image, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

import { api } from '../../services/_api';

import Cart from './Cart';

import cartImage from '../../../assets/images/cart.png';
import kickWoodyIcon from '../../../assets/images/kick-woody-icon.png';

interface CustomerProps{
  setPages: Dispatch<SetStateAction<boolean>>;
  setOrderDone: Dispatch<SetStateAction<boolean>>;
  openStore: boolean
}
export default function CustomerUI({setPages, setOrderDone, openStore}:CustomerProps){
  const [products, setProducts] = useState<any[]>([]);
  const [isCartPressed, setIsCartPressed] = useState(false);
  const [sendToCart, setSendToCart] = useState<any[]>([]);
  const [multiProduct, setMultiProduct] = useState<number[]>([]);

  const fetchProducts = async () => {
      try{
          const response = await api.get('/Products');
          setProducts(response.data);
      }
      catch(error){
          console.error(error);
      };
  };
      //fetch product from database
  useEffect(()=>{
      fetchProducts();
  }, []);
  
  const handleMultiProduct = (oldValue:number, sign:string, index:number)=>{
    if(sign === '-'){
      if(oldValue <= 0){
        return 1;
      }
      const newValue = [...multiProduct];
      newValue[index] = oldValue - 1;
      setMultiProduct(newValue);
      return oldValue-1;
    }
    const newValue = [...multiProduct];
    newValue[index] = oldValue + 1;
    setMultiProduct(newValue);
    return oldValue + 1;
  };

  return(
      <>
      {!isCartPressed ?(
        <View style={styles.customerUI}>
          <View style={styles.presentContainer}>
              <TouchableOpacity
                onPress={()=>{
                  if(openStore)
                    setIsCartPressed(true)
                }}
                style={styles.cartButton}
              >
                <Text style={styles.overLay}>{sendToCart.length}</Text>
                <Image style={styles.cartImage} source={cartImage}/>
              </TouchableOpacity>
              <Text style={styles.title}>What would you like?..</Text>
              <Image source={kickWoodyIcon} style={styles.image}/>
          </View>
          <ScrollView style={styles.product}>
            {products.map((item, index)=>(
              <View style={styles.list} key={index}>
                <Image 
                  style={styles.listImage} 
                  source={{ uri: `data:image/jpeg;base64,${item.base64Image}` }}
                />
                <View>
                  <Text style={styles.text}>{item.drink}</Text>
                  <Text style={styles.name}>{item.name}</Text>
                  <TextInput
                      multiline={true} // Çoklu satıra izin ver
                      textAlignVertical="top" // Yazı en tepeden başlasın (Android için önemli)
                      style={[styles.text, styles.input]}
                      defaultValue={item.description}
                  />
                  <View style={styles.priceAndButton}>
                    <Text style={styles.text}>{item.price}</Text>
                    <TouchableOpacity
                      onPress={()=>{
                        const count = multiProduct[index] || 1;
                        const itemsToAdd = Array(count).fill(item);

                        setSendToCart((prevCart) => [...prevCart, ...itemsToAdd]);
                        
                        handleMultiProduct(1, 'set', index);
                      }}
                      style={styles.addToCart}
                    >
                      <Text>
                        Add to Cart
                      </Text>
                    </TouchableOpacity>
                    <View style={{flexDirection: 'row', gap: 5}}>
                      <TouchableOpacity
                        onPress={()=>{handleMultiProduct(multiProduct[index] || 1, '-', index)}}
                      >
                          <Text style={{color: '#f7f1db'}}>-</Text>
                      </TouchableOpacity>
                      <Text style={{color: '#f7f1db'}}>{}
                        {multiProduct[index] || 1}
                      </Text>
                      <TouchableOpacity
                        onPress={()=>{handleMultiProduct(multiProduct[index] || 1, '+', index)}}  
                      >
                        <Text style={{color: '#f7f1db'}}>+</Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                </View>
              </View>
            ))}
          </ScrollView>
          <Text
            onPress={()=>{setPages(false)}}
            style={styles.bottom}
          >
            ←
          </Text>
        </View>
      ):
      (
        <Cart 
          setIsCartPressed = {setIsCartPressed}
          sendToCart = {sendToCart}
          setSendToCart = {setSendToCart}
          setPages = {setPages}
          setOrderDone = {setOrderDone}

        />
      )
      }
      </>
  );
}

const styles = StyleSheet.create({
  customerUI: {
    display: 'flex',
    flex: 1
  },
  presentContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'center',
    paddingRight: 30,
    paddingLeft: 30,
    paddingTop: 30,
    borderBottomWidth: 3, 
    borderBottomColor: '#f7f1db', 
    borderStyle: 'solid', 
    paddingBottom: 10,
    backgroundColor: '#f7f1db',
    height: 110
  },
  cartButton: {
    height: 40,
    width: 40,
    paddingTop: 20,
  },
  overLay: {
    position: 'absolute',
    top: 20,
    left: 30
  },
  cartImage: {
    height: 40,
    width: 60
  },
  title: {
    color: '#231305',
    paddingTop: 7,
    fontSize: 25,
    display: 'flex',
    fontWeight: 'bold',
    paddingLeft: 40
  },
  image: {
    height: 100,
    width: 100,
    transform: 'translateY(-10px)'
  },
  product: {
    flex: 1,
    backgroundColor: '#231305'
  },
  list: {
    color: '#f7f1db',
    display: 'flex',
    flexDirection: 'row',
    paddingLeft: 30,
    gap: 50,
    paddingBottom: 20,
    paddingTop: 10,
    alignItems: 'center'
  },
  listImage: {
    height: 150,
    width: 100
  },
  text: {
    color: '#f7f1db',
    flexShrink: 1,
    flexWrap: 'wrap',
  },
  name: {
    color: '#f7f1db',
    fontSize: 25,
    fontWeight: 'bold'
  },
  priceAndButton: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10
  },
  addToCart:{
    marginTop: 10,
    backgroundColor: '#905827',
    width: 85,
    borderRadius: 10,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    height: 25
  },
  bottom: {
    position: 'absolute',
    bottom: 40,
    fontSize: 100,
    color: 'white'
  },
  input: {
    width: 200
  }
});
