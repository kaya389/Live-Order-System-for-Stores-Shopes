import { useEffect, useState } from "react";

import { api, HUB_URL } from "../../services/_api";
import { HubConnectionBuilder, LogLevel } from "@microsoft/signalr";

import { ScrollView, Text, View, StyleSheet, TouchableOpacity } from "react-native";

import { Product } from "../CustomerFace/_products";

export default function LiveOrders(){
    const [orders, setOrders] = useState<any[]>([]);

    const fetchOrders = async () => {
        try {
            const res = await api.get('/Orders/live');
            setOrders(res.data);
        } catch (error) {
            console.error("Siparişler çekilemedi:", error);
        }
    };

    useEffect(()=>{
        fetchOrders();

        const connection = new HubConnectionBuilder()
            .withUrl(HUB_URL)
            .configureLogging(LogLevel.Information)
            .build();

        connection.start()
            .then(()=>{
                connection.invoke("JoinAdminGroup");
            })
            .catch(err=>{console.log(err)});

        connection.on("ReceiveNewOrder", (newOrder)=>{
            setOrders(prevOrders => [newOrder, ...prevOrders]);
            alert("new order");
        });

        return ()=>{
            connection.stop();
        };
    }, []);

    const handleApprove = async (orderId: number)=>{
        try{
            await api.post(`/Orders/approve/${orderId}`);
            fetchOrders();
        } catch(error){
            alert("didn't approved");
        }
    }

    return (
        <ScrollView style={{ padding: 10 }}>
            {orders.length === 0 && <Text>Henüz aktif sipariş yok.</Text>}
            
            {orders.map((order) => (
                <View key={order.id} style={styles.card}>
                    <Text style={styles.header}>Order #{order.id} - {order.customerName}</Text>
                    <Text>{order.customerPhone}</Text>
                    {/* Status Enum kontrolü: 1 genelde Paid/Bekleyen, 2 Hazırlanıyor vs. */}
                    <Text style={{fontWeight:'bold', color:'red'}}>Durum: {order.status}</Text>
                    
                    {order.items?.map((item: any, idx: number) => (
                        <Text key={idx}>- {item.productName} x{item.quantity} ({item.cupName})</Text>
                    ))}

                    <Text style={{marginTop:5, fontWeight:'bold'}}>Toplam: ₹{order.totalPrice}</Text>

                    {/* Dükkan onayı butonu */}
                    <TouchableOpacity onPress={() => handleApprove(order.id)} style={styles.btn}>
                        <Text style={{color:'white'}}>Onayla & Hazırla</Text>
                    </TouchableOpacity>
                </View>
            ))}
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    card: {
        backgroundColor: '#fff',
        padding: 15,
        marginBottom: 10,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#ddd'
    },
    header: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 5
    },
    btn: {
        marginTop: 10,
        backgroundColor: '#231305',
        padding: 10,
        borderRadius: 5,
        alignItems: 'center'
    }
});