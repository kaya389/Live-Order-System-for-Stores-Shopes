import { Dispatch, SetStateAction, useEffect, useState } from 'react';

import { Alert, Platform, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

import { api } from '../../services/_api';

import { calculatePickUpTime } from './_calculatePickUpTime';
import { Product } from './_products';

interface Purchase{
    setPurchase: Dispatch<SetStateAction<boolean>>;
    names: string[];
    sendToCart: Product[];
    totalPrice: number;
    setPages: Dispatch<SetStateAction<boolean>>;
    setOrderDone: Dispatch<SetStateAction<boolean>>;
}
export default function Purchase({setPurchase, names, sendToCart, totalPrice, setPages, setOrderDone}: Purchase){
    const [selectedTime, setSelectedTime] = useState(calculatePickUpTime(20));
    const [phoneNumber, setPhoneNumber] = useState('');
    const [days, setDays] = useState<any[]>([]);
    const [chosenLocation, setChosenLocation] = useState<string>('');

    const fetchDays = async () => {
          try{
              const response = await api.get('/ShopConfig');
              setDays(response.data);
          }
          catch(error){
              console.error(error);
          };
      };
    useEffect(()=>{
        fetchDays();
    }, []);
    

    const handlePaymentProcess = async () => {
        const time = new Date().toISOString();
        try {
            const orderPayload = {
                customerName: names[0],
                customerPhone: phoneNumber,
                pickupAddres: chosenLocation,
                pickupTime: selectedTime,
                totalPrice: `${totalPrice}`,
                cartItems: sendToCart.map((item, index) => ({
                    productName: item.name,
                    productId: item.id,
                    quantity: 1,
                    cupName: names[index],
                })),
                status: 'paid',
                isShopApproved: false,
                razorpayOrderId: '',
                razorpayPaymentId:'',
                createdAt: time
            };

            const response = await api.post('/Orders', orderPayload);
            if(response.status === 201 || response.status === 200){
                setPages(false);
                setOrderDone(true);
                if (Platform.OS === 'web') {
                    alert('added');
                } else {
                    Alert.alert('added', 'added');
                }
            }else{
                if (Platform.OS === 'web') {
                    alert('problem');
                } else {
                    Alert.alert('problem', 'problem');
                }
            }

        } catch (error: any) {
            console.log("HATA OLUŞTU:", error);

            if (error.response) {
                // Backend cevap verdi ama bir sorun var (Örn: Veri eksik, ID bulunamadı)
                // Hatanın tam metnini ekrana basıyoruz:
                Alert.alert("Sunucu Kızdı (Hata)", JSON.stringify(error.response.data));
                console.log("Sunucu Hatası Detayı:", error.response.data);
            } else if (error.request) {
                // İstek gitti ama hiç cevap gelmedi (İnternet/IP sorunu)
                Alert.alert("Ulaşılamıyor", "İstek gönderildi ama cevap yok. IP: " + api.defaults.baseURL);
            } else {
                // Kodda başka bir hata var
                Alert.alert("Kod Hatası", error.message);
            }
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
                marginLeft: '10%',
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

            <View
                style={styles.hello}
            >
                <Text style={styles.hello}>Choose pick-up location you want</Text>
                {days[0]?.address?.map((loc: string, index:number)=>(
                    <View
                        key={index}
                        style={{
                            flexDirection: 'column'
                        }}
                    >
                        <View
                            style={{
                                flexDirection: 'row'
                            }}
                        >
                            <TouchableOpacity
                                onPress={()=>{
                                    setChosenLocation(loc);
                                }}
                                style={{
                                    borderWidth: chosenLocation === loc ? 10 : 0,
                                    borderColor: 'white'
                                }}
                            >
                                <Text
                                    style={styles.hello}
                                >
                                    {loc}
                                </Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                ))}
            </View>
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
                    onPress={async ()=>{
                        const isPhoneEmpty = phoneNumber.trim() === '';
                        const isTimeNotSelected = selectedTime === '';
                        const isChosenLocation = chosenLocation === '';

                        if(!isTimeNotSelected && !isPhoneEmpty && !isChosenLocation){
                            await handlePaymentProcess();
                            if (Platform.OS === 'web') {
                                alert('to payment page...');
                            } else {
                                Alert.alert('to payment page...', 'to payment page...');
                            }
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
        position: 'absolute',
        fontSize: 100,
        color: 'white',
        right: 0
    }
})