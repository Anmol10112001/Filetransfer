import { Image, StyleSheet, Text, View } from 'react-native'
import React, { useEffect } from 'react'
import { resetAndNavigate } from '../utils/NavigationUtil'
import { commonStyles } from '../styles/commonStyles'

const splashscreen = () => {

  function navigatetohome() {

    resetAndNavigate('HomeScreen')


  }

  useEffect(() => {
    const timeout = setTimeout(navigatetohome, 1200);
    return () => clearTimeout(timeout);
  }, []);
  return (
    <View style={commonStyles.container}>
      <Image
        style={commonStyles.img}
        source={require('../assets/images/logo_text.png')}
      />
    </View>
  )
}

export default splashscreen

const styles = StyleSheet.create({})