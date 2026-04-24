import { StyleSheet } from "react-native";

export const styles = StyleSheet.create(
  { 
    container:{
      flex:1,
      backgroundColor:'white',
      height: '100%',
      padding:25,
},
box:{
  borderRadius: 20,
  backgroundColor: 'blue',
  color:'white',
  margin:10,
  padding:5,
},

box2:{
  color:'black',
  borderRadius: 10,
  backgroundColor: 'white',
  margin:20,
  padding:20,
},

boxtext:{
  padding:10,
  color:'blue',
  fontSize:20,
  textAlign:'center',
  fontWeight:'bold',

},

text1:{

  padding:10,
  color:'blue',
  fontSize:25,
  textAlign:'left',
  fontWeight:'bold',

},

text:{
  padding:10,
  color:'blue',
  fontSize:20,
  textAlign:'center',
  fontWeight:'bold',
},

text2:{
  padding:10,
  color:'white',
  fontSize:20,
  textAlign:'center',
  fontWeight:'normal',
},

textright:{
  fontSize:12, 
  textAlign: 'right'},
  textcenter:{
  fontSize:12, 
  textAlign: 'center'},

input:{
  backgroundColor: '#bdedfc',
  padding:10,
  marginTop:10,
  borderRadius:10

},

link: {
    color: 'blue',
    textDecorationLine: 'underline',
  },

  });

//export default styles;