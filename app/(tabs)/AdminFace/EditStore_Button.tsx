import { Dispatch, SetStateAction } from 'react';

import { api } from '../../services/_api';

import { Alert, Platform, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

interface OpenStore{
    openStore: boolean;
    setOpenStore: Dispatch<SetStateAction<boolean>>;
    fetchDays: () => Promise<void>
    config: any[]
}
export function EditStore_Button({openStore, setOpenStore, fetchDays, config}: OpenStore){
    

    const handleUpdateShop = async(id:number, updatedField:object)=>{
        try{
            const response = await api.put(`/ShopConfig/${id}`, updatedField);
            if(response.status === 200 || response.status===204){
                await fetchDays();
                if (Platform.OS === 'web') {
                    alert('updated');
                } else {
                    Alert.alert('updated', 'updated');
                }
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

    const handleAddresses = async(adress: string[])=>{
        for(let i = 0; i<7; i++){
            const fullUpdatedData = {...config[i], address: adress}
            await handleUpdateShop(i+1, fullUpdatedData);
        }
    }

    let current = '';
    return(
        <>
        <View>
            <Text
                style={{
                    color: openStore ? 'green' : 'red', 
                    fontSize: 10, 
                    fontWeight: 'bold'
                }}
            >
                {openStore ? 'your store is open now, change work hours to close' : 'your store is closed now, change work hours to close'}
            </Text>
            <View
                style={{
                    flexDirection: 'row'
                }}
            >
                
                <View
                    style={{
                        gap: 10
                    }}
                >
                    <Text>
                        Days
                    </Text>
                    <View
                        style={{gap: 17}}
                    >
                        <Text>Monday</Text>
                        <Text>Tuesday</Text>
                        <Text>Wednesday</Text>
                        <Text>Thursday</Text>
                        <Text>Friday</Text>
                        <Text>Saturday</Text>
                        <Text>Sunday</Text>
                    </View>
                </View>
                <View
                    style={{gap: 10}}
                >
                    <Text>
                        Work Hours:
                    </Text>
                    {config.map((item, index)=>(
                        <View
                            key={index}
                            style={{
                                flexDirection: 'row'
                            }}
                        >
                            <TextInput
                                style={styles.itemProps}
                                defaultValue={item.startTime}
                                onChangeText={(text) => {
                                    item.tempStart = text; 
                                }}
                            >
                            </TextInput>
                            <TextInput
                                style={styles.itemProps}
                                defaultValue={item.endTime}
                                onChangeText={(text) => {
                                    item.tempEnd = text; 
                                }}
                            >
                            </TextInput>
                            <TouchableOpacity
                                onPress={async ()=>{
                                    const newStart = item.tempStart || item.startTime;
                                    const newEnd = item.tempEnd || item.endTime;
                                    const fullUpdatedData = { ...item, startTime: newStart, endTime: newEnd };
                                    await handleUpdateShop(item.id, fullUpdatedData);
                                }}
                            >   
                                <Text>Update</Text>
                            </TouchableOpacity>
                            <TouchableOpacity>
                                <Text
                                    style={{
                                        marginLeft: 10,
                                        fontSize: 10,
                                        color: item.isStoreOpen ? 'green' : 'red',
                                        width: 150,
                                    }}
                                    onPress={()=>{
                                        const fullUpdatedData = {...item, isStoreOpen: !item.isStoreOpen}
                                        handleUpdateShop(item.id, fullUpdatedData);
                                    }}
                                >
                                    {item.isStoreOpen ? 'store is open this day, click to change' : 'store is close this day'}
                                </Text>
                            </TouchableOpacity>
                        </View>
                    ))}
                </View>
            </View>
            <View
                style={{
                    marginTop: 10
                }}
            >
                <ScrollView>
                    <Text>Your Pickup Places</Text>
                    {config[0]?.address?.map((adress:string, index:number)=>{
                        let currentAdress = adress;

                        return(
                            <View
                                style={{
                                    flexDirection: 'row',
                                    gap: 10
                                }}
                                key={index}
                            >
                                <TextInput
                                    defaultValue={adress}
                                    style={{
                                        borderWidth: 1
                                    }}
                                    onChangeText={(text) => {
                                        currentAdress = text;
                                    }}
                                />
                                <TouchableOpacity
                                    onPress={async ()=>{
                                        const fullUpdatedAdress = [...config[0].address];
                                        fullUpdatedAdress[index] = currentAdress;
                                        handleAddresses(fullUpdatedAdress);
                                    }}
                                >
                                    <Text>Change/Fill the Blank</Text>
                                </TouchableOpacity>
                                <TouchableOpacity
                                    onPress={async()=>{
                                        const fullUpdatedAdress = [...config[0].address];
                                        fullUpdatedAdress[index] = '';
                                        handleAddresses(fullUpdatedAdress);
                                    }}
                                >
                                    <Text>Delete</Text>
                                </TouchableOpacity>
                            </View>
                        )
                    })}
                    <View
                        style={{
                            marginTop: 10,
                            flexDirection: 'row',
                            gap: 10
                        }}
                    >
                        <TouchableOpacity
                            onPress={()=>{
                                const fullUpdatedAdress = [...config[0].address];
                                fullUpdatedAdress[fullUpdatedAdress.length] = current;
                                handleAddresses(fullUpdatedAdress);
                            }}
                        >
                            <Text>+</Text>
                        </TouchableOpacity>
                        <TextInput
                            defaultValue={'enter new address'}
                            onChangeText={(text)=>{
                                current = text;
                            }}
                        />
                    </View>
                </ScrollView>
            </View>
        </View>
        </>
    );
}

const styles = StyleSheet.create({
    itemProps: {
        padding: 5,
        flex: 1,
        height: 19,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 0,
        borderWidth: 1,
        width: 100
    },
});