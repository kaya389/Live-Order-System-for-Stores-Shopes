import { useEffect, useState } from 'react';

import { api } from '../../services/_api';

import { ScrollView, Text, View } from "react-native";

interface cartItems{
    id: number;
    productName: string;
    productId: number;
    quantity: number;
    cupName: string;
}

export default function OldOrders(){
    const [orders, setOrders] = useState<any[]>([]);

    const fetchOrders = async () => {
        try{
            const response = await api.get('/Orders');
            setOrders(response.data);
        }catch(error){
            console.error(error);
        }
    }

    useEffect(()=>{
        fetchOrders();
    }, []);

    return(
        <View>
            <ScrollView>
            {orders.map((order)=>(
                order.status !== 'paid' && order.status !== 'pending' &&
                <View key={order.id}
                    style={{
                        backgroundColor: order.status === 'cancelled' ? 'red' : 'green',
                        margin: 5
                    }}
                >
                    <View>
                        <View>
                            {order?.cartItems?.map((item:cartItems)=>(
                                <Text key = {item.id}>Drink: {item.productName} Name on Cup: {item.cupName}</Text>
                            ))}
                        </View>
                        <View>
                            <Text>
                                Customer's Name & Phone: {order.customerName}, {order.customerPhone}
                            </Text>
                            <Text>
                                Pickup Address & Time: {order.pickupAddres}, {order.pickupTime}
                            </Text>
                            <Text>Total Price: {order.totalPrice}</Text>
                        </View>
                    </View>
                </View>
            ))}
            </ScrollView>
        </View>
    );
}