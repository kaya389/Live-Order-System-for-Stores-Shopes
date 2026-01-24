import { Dispatch, SetStateAction, useState } from 'react';

import {View, Text, StyleSheet, TouchableOpacity, TextInput, Platform, Alert} from 'react-native';

import { api } from '../../services/_api';

import { calculatePickUpTime } from './_calculatePickUpTime';
import {Product} from './_products';

interface Purchase{
    setPurchase: Dispatch<SetStateAction<boolean>>;
    names: string[];
    sendToCart: Product[];
    totalPrice: number;
    setPages: Dispatch<SetStateAction<boolean>>;
    setOrderDone: Dispatch<SetStateAction<boolean>>;
}
export default function Purchase({setPurchase, names, sendToCart, totalPrice, setPages, setOrderDone}: Purchase){
    const [location, setLocation] = useState<string>('Sec 13 Parking Hisar');
    const [selectedTime, setSelectedTime] = useState(calculatePickUpTime(20));
    const [phoneNumber, setPhoneNumber] = useState('');

    const handlePaymentProcess = async () => {
        try {
            const orderPayload = {
                customerName: names[0],
                customerPhone: phoneNumber,
                cartItems: sendToCart.map((item, index) => ({
                    productId: item.id,
                    quantity: 1,
                    cupName: names[index]
                }))
            };

            const response = await api.post('/Orders/create', orderPayload);
            const { orderId, totalAmount } = response.data;

            //add razorpay here
            await api.post('/Orders/verify-payment', {
                orderId: orderId,
                paymentId: "mock_payment_id_123"
            });

            setPages(false);
            setOrderDone(true);

        } catch (error) {
            Alert.alert("Hata", "Sipariş oluşturulamadı. Backend çalışıyor mu?");
        }
    };

    const groupedItems = (array:any): Record<string, number>=>{
        const isStringArray = typeof array[0] === 'string';

        return array.reduce((acc:any, item:any) => { //fix any
            const key = isStringArray ? item : item.name;
            acc[key] = (acc[key] || 0) + 1;
            return acc;
        }, {} as Record<string, number>);
    };

    interface RadioButtonProps {
        location: string;
        value: string;
        selectedValue: string;
        onPress: (val: string) => void;
    }

    const RadioButton = ({location, value, selectedValue, onPress}: RadioButtonProps) =>{
        return(
            <TouchableOpacity 
                style={styles.radioContainer} 
                onPress={() => {
                    return onPress(value);
                }}
            >
                <View style={styles.outerCircle}>
                    {selectedValue === value && <View style={styles.innerCircle}/>}
                </View>
                <Text style={styles.radioLabel}>{location}</Text>
            </TouchableOpacity>
        );
    }

    return(
        <>
        <View
            style={{
                backgroundColor: '#231305',
                width: 350,
                height: 600,
                position: 'absolute',
                marginTop: '20%',
                marginLeft: '50%',
                transform: 'translateX(-50%)',
                borderWidth: 20, 
                borderColor: '#918c7a', 
                borderStyle: 'solid', 
            }}
        >
            <Text
                style={styles.hello}
            >   
                <Text
                    style={{
                        display: 'flex',
                        flexDirection: 'row',
                        gap: 4
                    }}
                >
                    Hello dear
                        {Object.entries(groupedItems(names)).map(([name, count], index) => (
                            <Text key={index}>
                                {name} {count > 1 ? `x${count}` : ""}{index < Object.keys(groupedItems(names)).length - 1 ? ", " : ""}
                            </Text>
                        ))}
                </Text>
                <Text 
                    style={{
                        display: 'flex',
                        flexDirection: 'row',
                        gap: 4
                    }}
                >Your order: 
                    {Object.entries(groupedItems(sendToCart)).map(([name, count], index) => (
                        <Text key={index}>
                            {name} {count > 1 ? `x${count}` : ""}{index < Object.keys(groupedItems(sendToCart)).length - 1 ? ", " : ""}
                        </Text>
                    ))}
                </Text>
            </Text>

            <Text
                style={styles.hello}
            >
                Choose pick-up location you want
                <RadioButton 
                    location={location}
                    value={`${location}`}
                    selectedValue={location} 
                    onPress={setLocation}
                />
            </Text>
            <Text
                style={styles.pickTime}
            >
                Choose pick-up time you want
                {[20, 30, 40, 60].map((mins) => (
                        <RadioButton 
                            key={mins}
                            location={`${calculatePickUpTime(mins)}m`}
                            value={calculatePickUpTime(mins)}
                            selectedValue={selectedTime} // Zaman state'ine bakmalı
                            onPress={setSelectedTime}    // Zaman state'ini güncellemeli
                        />
                ))}
            </Text>
            <TextInput
                style={styles.input}
                placeholder='enter your phone number please'
                onChangeText={(text)=>setPhoneNumber(text)}
                value={phoneNumber}
            />
            <Text
                style={styles.totalPrice}
            >   
                <Text>
                    Total: ₹{totalPrice}
                </Text>
            </Text>
            <TouchableOpacity
                    style={styles.purchase}
                    onPress={()=>{
                        const isPhoneEmpty = phoneNumber.trim() === '';
                        const isTimeNotSelected = selectedTime === '';

                        if(!isTimeNotSelected && !isPhoneEmpty){
                            handlePaymentProcess();
                        }
                        else{
                            if (Platform.OS === 'web') {
                                alert('please chose pickup options or enter your phone number...');
                            } else {
                                Alert.alert('missing info', 'please chose pickup options or enter your phone number...');
                            }
                        }
                    }}
                >
                    <Text>Go To Payment</Text>
                </TouchableOpacity>
            <Text
                onPress={()=>{setPurchase(false)}}
                style={styles.bottom}
            >
                ←
            </Text>
        </View>
        </>
    );
}

const styles = StyleSheet.create({
    hello: {
        fontSize: 20,
        color: '#918c7a',
        borderBottomWidth: 3, 
        borderBottomColor: '#918c7a', 
        borderStyle: 'solid',
        padding: 10,
        display: 'flex',
        flexDirection: 'column',
        gap: 5
    },
    radioContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingLeft: 2
    },
    outerCircle: {
        height: 24,
        width: 24,
        borderRadius: 12,
        borderWidth: 2,
        borderColor: '#905827', // Kahve tonun
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 1,
    },
    innerCircle: {
        height: 10,
        width: 10,
        borderRadius: 6,
        backgroundColor: '#905827', // Seçilince dolan renk
    },
    radioLabel: {
        color: '#f7f1db',
        fontSize: 16,
    },
    pickTime: {
        fontSize: 20,
        color: '#918c7a',
        borderBottomWidth: 3, 
        borderBottomColor: '#918c7a', 
        borderStyle: 'solid',
        padding: 10,
    },
    input: {
        color: '#918c7a',
        width: '100%',
        fontSize: 20,
        borderWidth: 3, 
        borderColor: '#918c7a', 
        borderStyle: 'solid',
        padding: 2,
        borderRadius: 10,
        marginTop: 10
    },
    totalPrice: {
        fontSize: 20,
        color: '#918c7a',
        borderBottomWidth: 3, 
        borderBottomColor: '#918c7a', 
        borderStyle: 'solid',
        padding: 10,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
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
    bottom: {
        fontSize: 100,
        color: 'white'
    }
})