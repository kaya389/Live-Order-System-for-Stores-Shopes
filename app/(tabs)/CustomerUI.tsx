import { StyleSheet, View, Text, Image, TouchableOpacity, ScrollView } from 'react-native';

import { products } from './products';

import kickWoodyIcon from '../../assets/images/kick-woody-icon.png';
import cartImage from '../../assets/images/cart.png'

export function CustomerUI(){
    return(
        <>
          <View style={styles.customerUI}>
            <View style={styles.presentContainer}>
                <Image source={cartImage}/>
                <Text style={styles.title}>What would you like?..</Text>
                <Image source={kickWoodyIcon} style={styles.image}/>
            </View>
            <ScrollView style={styles.product}>
              {products.map((item, index)=>(
                <View style={styles.list} key={index}>
                  <Image style={styles.listImage} source={item.path}/>
                  <View>
                    <Text style={styles.text}>{item.drink}</Text>
                    <Text style={styles.name}>{item.name}</Text>
                    <Text style={styles.text}>{item.explanation}</Text>
                    <Text style={styles.text}>{item.price}</Text>
                    <TouchableOpacity style={styles.addToCart}>Add to Cart</TouchableOpacity>
                  </View>
                </View>
              ))}
            </ScrollView>
          </View>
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
    borderBottomWidth: 3, 
    borderBottomColor: '#f7f1db', 
    borderStyle: 'solid', 
    paddingBottom: 10,
    backgroundColor: '#f7f1db',
    height: 100
  },
  title: {
    color: '#231305',
    paddingTop: 15,
    fontSize: 25,
    display: 'flex',
    fontWeight: 'bold',
    paddingLeft: 30
  },
  image: {
    height: 100,
    width: 100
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
    color: '#f7f1db'
  },
  name: {
    color: '#f7f1db',
    fontSize: 25,
    fontWeight: 'bold'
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
  }
});
