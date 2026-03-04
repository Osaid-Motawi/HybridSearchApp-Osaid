import React from 'react';
import {SafeAreaView,StyleSheet} from 'react-native';
import { WebView } from 'react-native-webview';

const App = () => {
return(
<SafeAreaView style={styles.container}>
<WebView
source={{uri: 'https://www.google.com'}}
style={styles.webview}
/>
</SafeAreaView>
);
};

const styles= StyleSheet.create({

container:{
flex: 1,
},
webview: {
flex: 1,
width: '100%',
height: '100%',
},
});
export default App;


