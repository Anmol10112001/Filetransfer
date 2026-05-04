import { View, Text } from 'react-native'
import React from 'react'
import Header from '../common/header'
import { homeHeaderStyles } from '../styles/homeHeaderStyles'
import { commonStyles } from '../styles/commonStyles'

const homescreen = () => {
  return (
    <View style={commonStyles.baseContainer}>
      <Header />
    </View>
  )
}

export default homescreen