import { Dispatch, SetStateAction, useState } from 'react';

import { Alert, Platform, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

import EditStore from './EditStore';
import LiveOrders from './LiveOrders';
import OldOrders from './OldOrders';

interface OpenStore{
    openStore: boolean;
    setOpenStore: Dispatch<SetStateAction<boolean>>
    fetchDays: () => Promise<void>
    config: any[]
}
export default function AdminPanel({openStore, setOpenStore, fetchDays, config}: OpenStore){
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
                    <View style={styles.tabContent}>
                        {whichTab === 'e'&&
                            <EditStore openStore={openStore} setOpenStore={setOpenStore} fetchDays={fetchDays} config={config}/>
                        }

                        {whichTab === 'o' &&
                            <OldOrders/>
                        }

                        {whichTab === 'l' &&
                            <LiveOrders/>
                        }
                    </View>
                </View>
            </>
        )
        }
        </>
    );
}

const styles = StyleSheet.create({
    adminDashboard: {
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'flex-start',
        alignItems: 'stretch',
        paddingTop: 60
    },
    editOldLive: {
        justifyContent: 'space-around',
        alignItems: 'center',
        display: 'flex',
        flexDirection: 'row',
        width: '100%',
    },
    tabButton: {
        borderLeftColor: '#231305',
        borderLeftWidth: 2,
        backgroundColor: '#eee',
        paddingHorizontal: 12,
        height: 50
    },
    title: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#231305',
    },
    tabButtonPressed: {
        backgroundColor: '#231305',
        paddingHorizontal: 12,
        paddingVertical: 10,
        height: 50
    },
    titlePressed: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#f7f1db'
    },
    tabContent: {
        flex: 1,
        borderTopColor: 'black',
        borderTopWidth: 2,
        marginTop: 25,
        width: '100%',
        height: '100%'
    }
});