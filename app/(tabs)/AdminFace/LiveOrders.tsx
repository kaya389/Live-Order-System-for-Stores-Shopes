import { useEffect, useState } from "react";

import { api } from "../../services/_api";

import { Alert, Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";

interface cartItems{
    id: number;
    productName: string;
    productId: number;
    quantity: number;
    cupName: string;
}

export default function LiveOrders(){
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

    const handleShopeApprove = async(id:number, updatedField:object)=>{
        try{
            const response = await api.put(`/Orders/${id}`, updatedField);
            if(response.status === 200 || response.status===204){
                await fetchOrders();
            }
        } catch(error){
            console.error("update fail", error);
            if (Platform.OS === 'web') {
                alert('fail');
            } else {
                Alert.alert('fail', 'fail');
            }
        }
    };

    return (
        <View>
            <ScrollView>
                {orders.map((order)=>(
                    order.status === 'paid' &&
                    <View key = {order.id}>
                        <View>
                            {order.cartItems.map((item:cartItems)=>(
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
                        <TouchableOpacity
                            onPress={async()=>{
                                const newShopApprovedData = {...order, isShopApproved: true}
                                await handleShopeApprove(order.id, newShopApprovedData);
                            }}
                        >
                            <Text>Confirm & Accept Order</Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            onPress={async()=>{
                                const newOrderStatusData = {...order, status: 'cancelled'}
                                await handleShopeApprove(order.id, newOrderStatusData);
                            }}
                        >
                            <Text>Cancel Order</Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            onPress={async()=>{
                                const newOrderStatusData = {...order, status: 'ready'}
                                await handleShopeApprove(order.id, newOrderStatusData);
                            }}
                        >
                            <Text>Order's Ready</Text>
                        </TouchableOpacity>
                    </View>
                ))}
            </ScrollView>
        </View>
    );
}