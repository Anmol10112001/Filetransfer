import { Platform, Text } from 'react-native'
import React from 'react'
import { RFValue } from 'react-native-responsive-fontsize'

const CommonText = ({
  variant,
  fontFamily = 'Okra-Regular',
  fontSize = 14,
  color = '#000',
  children,
  numberOfLines,
  onLayout,
  style,
  ...props
}) => {
    let computedfontsize = Platform.OS==='android'?RFValue(fontSize||12):RFValue(fontSize||10);
    
  return (


    <Text
      numberOfLines={numberOfLines}
      onLayout={onLayout}
      style={[
        {
          fontFamily,
          fontSize,
          color,
        },
        style,
      ]}
      {...props}
    >
      {children}
    </Text>
  )
}

export default CommonText

const styles = StyleSheet.create({
  text:{
    textAlign:'left',
  }
})
