import React from "react";
import { View, Text, Button } from "react-native";

export default function App(){
    return (
        <View style={{marginTop:50}}>
            <Text>Shop POS Mobile</Text>
            <Button title="Scan Barcode" />
        </View>
    );
}