import {useState} from 'react'

import { TextInput, TouchableOpacity, View, Platform, Alert, Text, ScrollView, StyleSheet} from "react-native";

import LiveOrders from './LiveOrders';
import OldOrders from './OldOrders';
import EditStore from './EditStore';

import { Product } from '../CustomerFace/_products';

export default function AdminPanel(){
    const [enteredCode, setEnteredCode] = useState('');
    const [isAdmin, setIsAdmin] = useState(false);
    const [whichTab, setWhichTab] = useState('l');

    const handleSubmit = () =>{
        if(enteredCode === '123'){
            setIsAdmin(true);
        }else{
            if (Platform.OS === 'web') {
                alert('wrong password');
            } else {
                Alert.alert('error', 'wrong password');
            }
        }
    }
    return(
        <>  
        {!isAdmin?(
            <View
                style={{
                    position: 'absolute',
                    paddingRight: '550%',
                    transform: 'translateX(5%)',
                    top: 300
                }}
            >
                <Text>Enter admin password</Text>
                <TextInput
                    style={{
                        borderWidth: 2,
                        borderColor: 'black',
                    }}
                    onChangeText={(text)=>setEnteredCode(text)}
                    value={enteredCode}
                />
                <TouchableOpacity
                    style={{
                        borderColor: 'gray',
                        borderWidth: 3,
                        marginTop: 3,
                        width: 60
                    }}
                    onPress={handleSubmit}
                >
                    <Text>Submit</Text>
                </TouchableOpacity>
            </View>
        )
        :
        (
            <>
                <View style={styles.adminDashboard}>
                    <View style={styles.editOldLive}>
                        <TouchableOpacity
                            style={[
                                whichTab === 'e' ? styles.tabButtonPressed : styles.tabButton
                            ]}
                            onPress={()=>{setWhichTab('e')}}
                        >
                            <Text 
                                style={[
                                    whichTab === 'e' ? styles.titlePressed : styles.title
                                ]}
                            >
                                Edit Store
                            </Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={[
                                whichTab === 'o' ? styles.tabButtonPressed : styles.tabButton
                            ]}
                            onPress={()=>{setWhichTab('o')}}
                        >
                            <Text
                                style={[
                                    whichTab === 'o' ? styles.titlePressed : styles.title
                                ]}
                            >
                                Old Orders
                            </Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={[
                                whichTab === 'l' ? styles.tabButtonPressed : styles.tabButton
                            ]}
                            onPress={()=>{setWhichTab('l')}}
                        >
                            <Text
                                style={[
                                    whichTab === 'l' ? styles.titlePressed : styles.title
                                ]}
                            >
                                Live Orders
                            </Text>
                        </TouchableOpacity>
                    </View>
                    <ScrollView style={styles.tabContent}>
                        {whichTab === 'e'&&
                            <EditStore/>
                        }

                        {whichTab === 'o' &&
                            <OldOrders/>
                        }

                        {whichTab === 'l' &&
                            <LiveOrders/>
                        }
                    </ScrollView>
                </View>
            </>
        )
        }
        </>
    );
}

const styles = StyleSheet.create({
    adminDashboard: {
        display: 'flex',
        flexDirection: 'column'
    },
    editOldLive: {
        flexDirection: 'row',
        gap: 20,
        position: 'absolute',
        right:'64%',
        transform: 'translateX(50%)',
    },
    tabButton: {
        borderLeftColor: '#231305',
        borderLeftWidth: 2,
        padding: 10
    },
    title: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#231305'
    },
    tabButtonPressed: {
        padding: 10,
        backgroundColor: '#231305'
    },
    titlePressed: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#f7f1db'
    },
    tabContent: {
        flex: 1,
        top: 50,
        borderTopColor: '#231305',
        borderTopWidth: 2,
    }
});