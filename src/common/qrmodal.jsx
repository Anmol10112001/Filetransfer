import { Text, View, Modal, StyleSheet, TouchableOpacity } from 'react-native'
import React, { useState } from 'react'
import { screenHeight, screenWidth } from '../utils/Constants'
import ShimmerPlaceholder from 'react-native-shimmer-placeholder'
import LinearGradient from 'react-native-linear-gradient'
const Qrmodal = ({ visible, onclose }) => {
  const [qrvalue, setqrvalue] = useState(null)
  const [loading, setloading] = useState(true)

  return (
    <Modal
      // transparent={true}
      animationType='slide'
      visible={visible}
      onRequestClose={onclose}
    >
      <>
        <View style={{ flexDirection: 'row', justifyContent: 'flex-end', paddingRight: screenWidth * 0.012 }}>

          {/* <Text>Anmol is here </Text> */}
          <TouchableOpacity onPress={onclose}>
            <Text>close</Text></TouchableOpacity>
        </View>

        <View style={{justifyContent:'center',alignContent:'center',alignItems:'center',paddingTop:screenHeight*0.12}}>
          {/* {loading ? (
            <ShimmerPlaceholder
              LinearGradient={LinearGradient}
              style={{ width: 200, height: 200, borderRadius: 10 }}
            /> */}
          {/* )  */}
          {loading || qrvalue==null || qrvalue=='' ?
            <ShimmerPlaceholder
              LinearGradient={LinearGradient}
              style={{ width: 200, height: 200, borderRadius: 10 }}
            />
            :
            <View>
              <Text>
                Qr code
              </Text>
            </View>
          }


        </View>

        {/* --------------------------- */}
        <View>
          <Text>
            custom text input field
          </Text>
        </View>
      </>

    </Modal>
  )
}

export default Qrmodal

const styles = StyleSheet.create({})