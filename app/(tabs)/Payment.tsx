import { Text } from 'react-native';

import {Product} from './CustomerFace/products';

interface Payment{
    names: string[];
    phoneNumber: string;
    location: string;
    selectedTime: string;
    sendToCart: Product[];
    totalPrice: number;
};

export function Payment({
    names, phoneNumber, location, selectedTime, sendToCart, totalPrice}: Payment){

    const time = selectedTime;
    
    return(
        <>
            <Text>{names[0]}</Text>
            <Text>{phoneNumber}</Text>
            <Text>{location}</Text>
            <Text>{time}</Text>
            {sendToCart.map((item)=>(<Text>{item.name}</Text>))}
            <Text>{totalPrice}</Text>
        </>
    );
}