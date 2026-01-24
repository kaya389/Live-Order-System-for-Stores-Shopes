import { Dispatch, SetStateAction, use, useState } from 'react';

import {View, Text, StyleSheet, TouchableOpacity, Image, TextInput, ScrollView, Alert, Platform} from 'react-native';

import Purchase from './Purchase';

import {Product} from './_products';

import kickBlackPenIcon from '../../../assets/images/kick-black-pen-icon.jpeg';

interface CartProps{
    sendToCart: Product[];
    setIsCartPressed: Dispatch<SetStateAction<boolean>>;
    setSendToCart: Dispatch<SetStateAction<Product[]>>;
    setPages: Dispatch<SetStateAction<boolean>>;
    setOrderDone: Dispatch<SetStateAction<boolean>>;
}

export default function Cart({setIsCartPressed, sendToCart, setSendToCart, setPages, setOrderDone}:CartProps){
    const [names, setNames] = useState<string[]>([]);
    const [purchase, setPurchase] = useState(false);

    const handleNameChange = (index:number, text:string)=>{
        const newNames = [...names];
        newNames[index] = text;
        setNames(newNames);
    };

    const totalPrice = sendToCart.reduce((sum, item) => {
        const price = parseFloat(item.price.replace(/[^0-9.]/g, '')) || 0;
        return sum + price;
    }, 0);

    return(
        <>
            <View style={styles.customerUI}>
                {sendToCart.length !== 0 ?(
                    <>
                    <ScrollView>
                    {sendToCart.map((item, index)=>(
                        <View style={styles.list} key={index}>
                            <View style={styles.namePrice}>
                                <Text style={styles.name}>{item.name}</Text>
                                <View style={{flexDirection: 'row'}}>
                                    <Text style={styles.text}>{item.price}</Text>
                                    <TouchableOpacity
                                        onPress={()=>{
                                            const newCart = sendToCart.filter((_, i)=>i !== index)
                                            setSendToCart(newCart);
                                            const newNames = names.filter((_, i)=>i!==index);
                                            setNames(newNames);
                                        }}
                                    >
                                        <Text style={{color: 'red', padding: 5}}>
                                            delete this one
                                        </Text>
                                    </TouchableOpacity>
                                </View>
                                <TextInput
                                    style={styles.input}
                                    placeholder='enter name you want on your cup'
                                    onChangeText={(text)=>{
                                        handleNameChange(index, text);
                                    }}
                                    value={names[index] || ''}
                                />
                                <View
                                    style={{
                                        display: 'flex',
                                        flexDirection: 'row',
                                        paddingTop: 15
                                    }}
                                >
                                    <TouchableOpacity
                                        style={{
                                            borderBottomWidth: 3, 
                                            borderColor: '#918c7a', 
                                            borderStyle: 'solid',
                                            marginLeft: 5
                                        }}
                                        onPress={()=>{
                                            const targetName = names[index] || "";
                                            const updatedNames = sendToCart.map(()=>targetName);
                                            setNames(updatedNames);
                                        }}
                                    >
                                        <Text>Apply same name to all</Text>
                                    </TouchableOpacity>
                                </View>
                            </View>
                            <Image style={styles.listImage} source={item.path}/>
                        </View>
                    ))}
                    </ScrollView>
                    <TouchableOpacity
                        style={styles.purchase}
                        onPress={()=>{
                            const hasEmptyName = sendToCart.some((_, index) => !names[index]);
                            if(!hasEmptyName)
                            setPurchase(true)
                            else{
                                if (Platform.OS === 'web') {
                                    alert('please enter your name to be written on cup');
                                } else {
                                    Alert.alert('missing info', 'please enter your name...');
                                }
                            }
                        }}
                    >
                        <Text style={styles.title}>Purchase! ₹{totalPrice}</Text>
                    </TouchableOpacity>
                    </>
                )
                :
                (
                    <>
                        <View style={{padding:90}}>
                            <View style={styles.namePrice}>
                                <Text style={styles.name}>you didn't add any item to cart</Text>
                            </View>
                            <Image style={styles.listImage} source={kickBlackPenIcon}/>
                        </View>
                    </>
                )
                }
                <Text
                    onPress={()=>{setIsCartPressed(false)}}
                    style={styles.bottom}
                >
                    ←
                </Text>
                {purchase?(
                    <Purchase 
                        setPurchase={setPurchase} 
                        names={names} 
                        sendToCart={sendToCart}
                        totalPrice={totalPrice}
                        setPages = {setPages}
                        setOrderDone = {setOrderDone}
                    />
                )
                :
                (
                    <></>
                )
                }
            </View>
        </>
    );
}

const styles = StyleSheet.create({
    customerUI: {
        display: 'flex',
        flex: 1
    },
    list: {
        display: 'flex',
        flexDirection: 'row',
        gap: 50,
        paddingBottom: 20,
        paddingTop: 10,
        alignItems: 'center',
        borderBottomWidth: 3, 
        borderBottomColor: '#918c7a', 
        borderStyle: 'solid', 
    },
    listImage: {
        height: 150,
        width: 120
    },
    namePrice: {
        paddingLeft: 10
    },
    input: {
        width: 240,
        fontSize: 15,
        borderWidth: 3, 
        borderColor: '#918c7a', 
        borderStyle: 'solid',
        padding: 2,
        borderRadius: 10,
        marginTop: 10
    },
    text: {
        fontSize: 20
    },
    name: {
        fontSize: 25,
        fontWeight: 'bold'
    },
    bottom: {
        position: 'absolute',
        bottom: 1,
        fontSize: 100
    },
    purchase:{
        backgroundColor: '#d7975e',
        width: 200,
        borderRadius: 10,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: 40,
        position: 'absolute',
        bottom: 10,
        marginRight: '50%',
        transform: 'translateX(50%)'
    },
    title: {
        fontWeight: 'bold',
        fontSize: 20
    }
});