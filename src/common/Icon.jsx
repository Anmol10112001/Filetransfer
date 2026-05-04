import Ionicons from 'react-native-vector-icons/Ionicons';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import Entypo from 'react-native-vector-icons/Entypo';
import AntDesign from 'react-native-vector-icons/AntDesign';
import Feather from 'react-native-vector-icons/Feather';
import Foundation from 'react-native-vector-icons/Foundation';
import EvilIcons from 'react-native-vector-icons/EvilIcons';
import SimpleLineIcons from 'react-native-vector-icons/SimpleLineIcons';
import Octicons from 'react-native-vector-icons/Octicons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import Zocial from 'react-native-vector-icons/Zocial';
import Fontisto from 'react-native-vector-icons/Fontisto';
import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { RFValue } from 'react-native-responsive-fontsize';
const Icon = ({ name, size, color, iconFamily }) => {
    return (
        <>
            {
                iconFamily === 'Ionicons' && <Ionicons name={name} size={RFValue(size)} color={color} />
            }
            {
                iconFamily === 'MaterialIcons' && <MaterialIcons name={name} size={RFValue(size)} color={color} />
            }
            {
                iconFamily === 'FontAwesome' && <FontAwesome name={name} size={size} color={color} />
            }
            {
                iconFamily === 'FontAwesome5' && <FontAwesome5 name={name} size={size} color={color} />
            }
            {
                iconFamily === 'Entypo' && <Entypo name={name} size={size} color={color} />
            }
            {
                iconFamily === 'AntDesign' && <AntDesign name={name} size={size} color={color} />
            }
            {
                iconFamily === 'Feather' && <Feather name={name} size={size} color={color} />
            }
            {
                iconFamily === 'Foundation' && <Foundation name={name} size={size} color={color} />
            }
            {
                iconFamily === 'EvilIcons' && <EvilIcons name={name} size={size} color={color} />
            }
            {
                iconFamily === 'SimpleLineIcons' && <SimpleLineIcons name={name} size={size} color={color} />
            }
            {
                iconFamily === 'Octicons' && <Octicons name={name} size={size} color={color} />
            }
            {
                iconFamily === 'MaterialCommunityIcons' && <MaterialCommunityIcons name={name} size={RFValue(size)} color={color} />
            }
            {
                iconFamily === 'Zocial' && <Zocial name={name} size={size} color={color} />
            }
            {
                iconFamily === 'Fontisto' && <Fontisto name={name} size={size} color={color} />
            }


        </>
    )
}

export default Icon

const styles = StyleSheet.create({})
