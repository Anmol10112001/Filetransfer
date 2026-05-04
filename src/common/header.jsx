import { Dimensions, Image, SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import { homeHeaderStyles } from '../styles/homeHeaderStyles'
import Icon from './Icon'
import { commonStyles } from '../styles/commonStyles'
import svg, { Path, Defs, LinearGradient, Stop, Svg } from 'react-native-svg'
import { svgPath } from '../utils/Constants'
import Qrmodal from './qrmodal'
const height = Dimensions.get('window').height
const width = Dimensions.get('window').width
const Header = () => {
    const[visible,setvisible]=useState(false)

    const closemodal=()=>{
        setvisible(false)
    }
    return (
        <View style={homeHeaderStyles.mainContainer}>
            {/* <Text>Header</Text> */}

            <View style={[commonStyles.flexRowBetween, homeHeaderStyles.container]}>
                <TouchableOpacity>
                    <Icon name="menu" size={24} color="white" iconFamily="MaterialIcons" />
                </TouchableOpacity>

                <Image
                    source={require('../assets/images/logo_t.png')}
                    style={{ height: height * 0.048, width: width * 0.40, resizeMode: 'contain', justifyContent: 'center' }}
                />
                <TouchableOpacity onPress={()=>setvisible(true)}>

                    <Image
                        source={require('../assets/images/profile.jpg')}
                        style={{ height: height * 0.050, width: width * 0.10, resizeMode: 'cover', justifyContent: 'flex-end', borderRadius: 140 }}
                    />
                </TouchableOpacity>
            </View>
            <Svg height={height * 0.18} width={width}
                viewBox='0 0 1440 220'
                style={homeHeaderStyles.curve}
            >
                <Defs>
                    <LinearGradient id="grad" x1="0" y1="0" x2="0" y2="1">
                        <Stop offset="0%" stopColor="#007AFF" stopOpacity={'1'} />
                        <Stop offset="100%" stopColor="#80BFFF" stopOpacity={'1'} />
                    </LinearGradient>
                </Defs>
                <Path
                    d={svgPath}
                    fill="80BFFF"
                />
                <Path
                    d={svgPath}
                    fill="url(#grad)"
                />
            </Svg>
            {
            visible && <Qrmodal visible={visible} onclose={closemodal} />
            }
        </View>
    )
}

export default Header

const styles = StyleSheet.create({})