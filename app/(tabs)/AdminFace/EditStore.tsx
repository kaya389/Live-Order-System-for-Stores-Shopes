import { Dispatch, SetStateAction, useEffect, useState } from 'react';

import { api } from '../../services/_api';

import * as ImagePicker from 'expo-image-picker';

import { Alert, Image, Platform, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

import { EditStore_Button } from './EditStore_Button';

interface OpenStore{
    openStore: boolean;
    setOpenStore: Dispatch<SetStateAction<boolean>>;
    fetchDays: () => Promise<void>
    config: any[]
}

export default function EditStore({openStore, setOpenStore, fetchDays, config}: OpenStore){
    const [productList, setProductList] = useState<any[]>([]);
    const [isMenu, setIsMenu] = useState(false);
    const [deleteAddDiv, setDeleteAddDiv] = useState(false);
    const [itsDelete, setItsDelete] = useState(false);
    const [deleteItemId, setDeleteItemId] = useState(0);
    const [newItem, setNewItem] = useState({
        name: '',
        drink: '',
        description: '',
        price: 0,
        base64Image: '',
        isAvailable: true
    });

    const fetchProducts = async () => {
        try{
            const response = await api.get('/Products');
            setProductList(response.data);
        }
        catch(error){
            console.error(error);
        };
    };
    //fetch product from database
    useEffect(()=>{
        fetchProducts();
    }, []);

    const pickImage = async () =>{
        let result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ImagePicker.MediaTypeOptions.Images,
            allowsEditing: true,
            aspect: [1,1],
            quality: 0.5,
            base64: true
        });

        if(!result.canceled){
            return result.assets[0].base64;
        }
        return null;
    };

    const handleImageUpdate = async (product: any)=>{
        const base64 = await pickImage();
        if(!base64) return;

        const updatedProduct = {...product, base64Image: base64};

        await handleUpdateProduct(product.id, updatedProduct);
    }

    const handleUpdateProduct = async(id:number, updatedField:object)=>{
        try{
            const response = await api.put(`/Products/${id}`, updatedField);
            if(response.status === 200 || response.status===204){
                await fetchProducts();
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

    const handleDeleteProduct = async (id: number) => {
        try{
            const response = await api.delete(`/Products/${id}`);
            if(response.status === 200 || response.status === 200){
                await fetchProducts();
                if (Platform.OS === 'web') {
                    alert('done');
                } else {
                    Alert.alert('done', 'done');
                }
            }
        }catch(error){
            console.error("delete fail", error);
            if (Platform.OS === 'web') {
                alert('fail');
            } else {
                Alert.alert('fail', 'fail');
            }
        }
    }

    const handleAddProduct = async () =>{
        try{
            const response = await api.post(`/Products`, newItem);

            if(response.status === 201 || response.status === 200){
                await fetchProducts();
                setNewItem({name: '', drink: '', description: '', price: 0, base64Image: '', isAvailable: true});
                if (Platform.OS === 'web') {
                    alert('added');
                } else {
                    Alert.alert('added', 'added');
                }
            }
        }catch(error){
            console.error('fail', error);
            if (Platform.OS === 'web') {
                alert('fail');
            } else {
                Alert.alert('fail', 'fail');
            }
        }
    }

    return(
        <>
            <View style={styles.containerMain}>
                <View style={styles.containerLeft}>
                    <TouchableOpacity
                        onPress={()=>{
                            setIsMenu(true);
                        }}                    
                        style={styles.editMenu}>
                        <Text style={styles.title}>Edit Products</Text>
                    </TouchableOpacity>
                    <TouchableOpacity 
                        onPress={()=>{
                            setIsMenu(false);
                        }}
                        style={styles.editMenu}>
                        <Text style={styles.title}>Edit Store</Text>
                    </TouchableOpacity>
                </View>
                <View style={styles.containerRight}>
                    {isMenu ? (
                        <>
                            <ScrollView
                                showsVerticalScrollIndicator={false}
                                style={{
                                    flex: 1,
                                    width: '100%'
                                }}
                                contentContainerStyle={{ 
                                    alignItems: 'center',
                                    gap: 10, 
                                    paddingBottom: 50 // En alttaki ürünün görünmesi için pay bırak
                                }}
                            >
                                {productList.map((product, index)=>(
                                    <View key={index} style={styles.itemPropContainer}>
                                        <View style = {styles.itemProp}>
                                            <Text
                                                style={styles.itemProps}
                                            >
                                                Product Name:
                                            </Text>
                                            <TextInput
                                                style={styles.itemProps}
                                                defaultValue={product.name}
                                                onChangeText={(text) => {
                                                    product.tempName = text; 
                                                }}
                                            ></TextInput>
                                            <TouchableOpacity
                                                style={styles.itemProps}
                                                onPress={async ()=>{
                                                    const newName = product.tempName || product.name;
                                                    const fullUpdatedData = { ...product, name: newName };
                                                    await handleUpdateProduct(product.id, fullUpdatedData);
                                                }}
                                            >
                                                <Text>Change</Text>
                                            </TouchableOpacity>
                                        </View>
                                        <View style = {styles.itemProp}>
                                            <Text
                                                style={styles.itemProps}
                                            >Drink's Type:</Text>
                                            <TextInput
                                                style={styles.itemProps}
                                                defaultValue={product.drink}
                                                onChangeText={(text) => {
                                                    product.tempDrinkName = text; 
                                                }}
                                            ></TextInput>
                                            <TouchableOpacity
                                                style={styles.itemProps}
                                                onPress={()=>{
                                                    const fullUpdatedData = { ...product, drink: product.tempDrinkName };
                                                    handleUpdateProduct(product.id, fullUpdatedData)
                                                }}
                                            >
                                                <Text>Change</Text>
                                            </TouchableOpacity>
                                        </View>
                                        <View style = {[styles.itemProp]}>
                                            <Text
                                                style={[styles.itemProps]}
                                            >Drink's Description:
                                            </Text>
                                            <TextInput
                                                multiline={true}
                                                textAlignVertical="top"
                                                style={[styles.itemProps]}
                                                defaultValue={product.description}
                                                onChangeText={(text) => {
                                                    product.tempDescription = text; 
                                                }}
                                            ></TextInput>
                                            <TouchableOpacity
                                                style={[styles.itemProps]}
                                                onPress={()=>{
                                                    const fullUpdatedData = { ...product, description: product.tempDescription };
                                                    handleUpdateProduct(product.id, fullUpdatedData)
                                                }}
                                            >
                                                <Text>Change</Text>
                                            </TouchableOpacity>
                                        </View>
                                        <View style = {styles.itemProp}>
                                            <Text
                                                style={styles.itemProps}
                                            >
                                                Price:
                                            </Text>
                                            <TextInput
                                                style={styles.itemProps}
                                                defaultValue={product.price.toString()}
                                                onChangeText={(text) => {
                                                    product.tempPrice = text; 
                                                }}
                                            ></TextInput>
                                            <TouchableOpacity
                                                style={styles.itemProps}
                                                onPress={()=>{
                                                    const fullUpdatedData = { ...product, price: Number(product.tempPrice) };
                                                    handleUpdateProduct(product.id, fullUpdatedData);
                                                }}
                                            >
                                                <Text>Change</Text>
                                            </TouchableOpacity>
                                        </View>
                                        <View style = {[styles.itemProp, styles.image]}>
                                            <Text
                                                style={[styles.itemProps]}
                                            >
                                                Image:
                                            </Text>
                                            <Image 
                                                style={styles.itemProps}
                                                source={{ uri: `data:image/jpeg;base64,${product.base64Image}` }}
                                            >
                                            </Image>
                                            <TouchableOpacity
                                                style={styles.itemProps}
                                                onPress={()=>{
                                                    handleImageUpdate(product);
                                                }}
                                            >
                                                <Text>
                                                    Change
                                                </Text>
                                            </TouchableOpacity>
                                        </View>
                                        <View style = {styles.itemProp}>
                                            <Text
                                                style={styles.itemProps}
                                            >on sale?:</Text>
                                            <Text
                                                style={styles.itemProps}
                                            >
                                                {product.isAvailable ? 'yes' : 'no'}
                                            </Text>
                                            <TouchableOpacity
                                                style={styles.itemProps}
                                                onPress={()=>{
                                                    const fullUpdatedData = {...product, isAvailable: !product.isAvailable}
                                                    handleUpdateProduct(product.id, fullUpdatedData);
                                                }}
                                            >
                                                <Text>
                                                    Change
                                                </Text>
                                            </TouchableOpacity>
                                        </View>
                                        <View
                                            style={{flexDirection:'row'}}
                                        >
                                            <TouchableOpacity
                                                onPress={()=>{
                                                    setDeleteAddDiv(true);
                                                    setItsDelete(true);
                                                    setDeleteItemId(product.id);
                                                }}
                                                style={styles.editMenu}>
                                                <Text>Delete from Menu</Text>
                                            </TouchableOpacity>
                                        </View>
                                    </View>
                                ))}
                            </ScrollView>
                            {deleteAddDiv && 
                                <View style={styles.deleteAddDiv}>
                                    {itsDelete?
                                        (   
                                            <View>
                                                <Text
                                                    style={styles.deleteAddDivText}
                                                >Are You Sure?</Text>
                                                <TouchableOpacity
                                                    onPress={()=>{handleDeleteProduct(deleteItemId)}}
                                                >
                                                    <Text
                                                        style={styles.deleteAddDivText}
                                                    >Yes</Text>
                                                </TouchableOpacity>
                                                <TouchableOpacity
                                                    onPress={()=>{
                                                        setDeleteAddDiv(false);
                                                    }}
                                                >
                                                    <Text
                                                        style={styles.deleteAddDivText}
                                                    >Cancel or Exit</Text>
                                                </TouchableOpacity>
                                            </View>
                                        )
                                        :
                                        (
                                            <ScrollView>
                                            <ScrollView
                                                horizontal={true}
                                            >
                                                <TouchableOpacity
                                                    onPress={()=>setDeleteAddDiv(false)}
                                                >
                                                    <Text
                                                        style={styles.deleteAddDivText}
                                                    >Exit</Text>
                                                </TouchableOpacity>
                                                <View>
                                                    <View style={styles.itemPropContainer}>
                                                        <View style = {styles.itemProp}>
                                                            <Text
                                                                style={styles.deleteAddDivText}
                                                            >
                                                                Product Name:
                                                            </Text>
                                                            <TextInput                                                                
                                                                onChangeText={(text) => {
                                                                    setNewItem({...newItem, name: text})
                                                                }}
                                                                style={[styles.deleteAddDivText, styles.deletAddDivInput]}
                                                            ></TextInput>                                                                    
                                                        </View>
                                                        <View style = {styles.itemProp}>
                                                            <Text
                                                                style={styles.deleteAddDivText}
                                                            >Drink's Type:</Text>
                                                            <TextInput
                                                                style={[styles.deleteAddDivText, styles.deletAddDivInput]}
                                                                onChangeText={(text) => {
                                                                    setNewItem({...newItem, drink: text})
                                                                }}
                                                            ></TextInput>                                                                            
                                                        </View>
                                                        <View style = {[styles.itemProp]}>
                                                            <Text
                                                                style={styles.deleteAddDivText}
                                                            >Drink's Description:
                                                            </Text>
                                                            <TextInput
                                                                style={[styles.deleteAddDivText, styles.deletAddDivInput]}
                                                                onChangeText={(text) => {
                                                                    setNewItem({...newItem, description: text})
                                                                }}
                                                            ></TextInput>                                                                            
                                                        </View>
                                                        <View style = {styles.itemProp}>
                                                            <Text
                                                                style={styles.deleteAddDivText}
                                                            >
                                                                Price:
                                                            </Text>
                                                            <TextInput
                                                                style={[styles.deleteAddDivText, styles.deletAddDivInput]}
                                                                onChangeText={(text) => {
                                                                    setNewItem({...newItem, price: Number(text)})
                                                                }}
                                                            ></TextInput>                                                                            
                                                        </View>
                                                        <View style = {[styles.itemProp, styles.image]}>
                                                            
                                                            <Image 
                                                                style={styles.uploadImage}
                                                                source={{ uri: `data:image/jpeg;base64,${newItem.base64Image}` }}
                                                            />
                                                            <TouchableOpacity
                                                                style={styles.itemProps}
                                                                onPress={async () => {
                                                                    const b64 = await pickImage();
                                                                    setNewItem({...newItem, base64Image: `${b64}`});
                                                                }}
                                                            >
                                                                <Text
                                                                    style={styles.deleteAddDivText}
                                                                >
                                                                    Upload image
                                                                </Text>
                                                            </TouchableOpacity>
                                                        </View>
                                                        <TouchableOpacity
                                                            onPress={()=>{
                                                                handleAddProduct();
                                                            }}
                                                        >
                                                            <Text
                                                                style={styles.deleteAddDivText}
                                                            >Add this product to menu</Text>
                                                        </TouchableOpacity>
                                                    </View>
                                                </View>
                                            </ScrollView>
                                            </ScrollView>
                                        )}
                                </View>
                            }
                            <TouchableOpacity
                                onPress={()=>{
                                    setDeleteAddDiv(true);
                                    setItsDelete(false);
                                }}
                                style={{
                                    marginBottom: 100,
                                    borderWidth: 2,
                                    width: 150,                                    
                                    borderRadius: 10
                                }}>
                                <Text>Add New Item to Menu</Text>
                            </TouchableOpacity>
                        </>
                    ) 
                    : 
                    (
                        <>
                            <EditStore_Button openStore={openStore} setOpenStore={setOpenStore} fetchDays={fetchDays} config={config}/>
                        </>
                    )}
                </View>
            </View>
        </>
    );
}

const styles = StyleSheet.create({
    containerMain: {
        flex: 1,
        display: 'flex',
        flexDirection: 'column'
    },
    containerLeft: {
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 0,

    },
    editMenu: {
        borderWidth: 2,
        height: 25,
        borderRadius: 20,
        paddingLeft: 3,
        width: 125,
        marginTop: 0
    },
    title: {
        fontSize: 18, 
        fontWeight: 'bold'
    },
    containerRight: {
        flex: 1,
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        marginTop: 10,
        paddingHorizontal: 10
    },
    itemPropContainer: {
        display: 'flex',
        flexDirection: 'column',
        marginBottom: 50,
        gap: 0,
        width: '90%'
    },
    itemProp:{
        width: '100%',
        justifyContent: 'space-between',
        display: 'flex',
        flexDirection: 'row',
        gap: 5,
        minHeight: 50,
        paddingHorizontal: 5
    },
    itemProps: {
        padding: 5,
        flex: 1,
        minHeight: 40,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 0
    },
    image: {
        minHeight: 193
    },
    deleteAddDiv: {
        backgroundColor: '#231305',
        width: '100%',
        height: '100%',
        position: 'absolute',
        borderWidth: 20, 
        borderColor: '#918c7a', 
        borderStyle: 'solid',
        bottom: 100
    },
    deleteAddDivText: {
        color: '#f7f1db',
        paddingTop: 7,
        fontSize: 25,
        display: 'flex',
        fontWeight: 'bold',
        padding: 40
    },
    deletAddDivInput: {
        borderWidth: 2,
        borderColor: '#f7f1db'
    },
    uploadImage: {
        padding: 5,
        height: 100,
        width: 70,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 0
    },
});