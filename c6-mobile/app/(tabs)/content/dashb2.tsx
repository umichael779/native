import { ScrollView, View, Text, TextInput, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { useState } from 'react';
import { Button } from '@react-navigation/elements';


export default function Welcome() {
  
  function MyButton() {
    const navigation = useNavigation();
    }; 

    return(
      <SafeAreaView >
      <ScrollView >          
      <View style={styles.container}>
      <Text style={styles.text1}>Hello, Welcome</Text>
      <Text style={styles.text2}>Savannah Nguyen</Text>              
      <TextInput  placeholder=" Search for a doctor " style={styles.input} />
      </View>
   
      
      </ScrollView>
      </SafeAreaView>
      
    );
  
}

const styles = StyleSheet.create({
  container: {
    backgroundColor:'#8977eb',
    padding: 20,
    marginTop: 1,
  },

  text1: {
    padding: 12,
    fontFamily: 'tahoma',
    fontSize:12, 
    color:'#fff'
  },

   text2: {
    padding: 12,
    fontFamily: 'tahoma',
    fontSize:18, 
    color:'#fff'
  },

  input: {
    height: 45,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    paddingHorizontal: 15,
    fontSize: 16,
    padding:25,
    color:'#fff',
    
  },

  box:{
  borderRadius: 20,
  backgroundColor: 'blue',
  color:'white',
  margin:10,
  padding:5,
},

but:{
  borderRadius: 10,
  backgroundColor: 'blue',
  color:'#fff',
  fontWeight: 100,
},

but2:{
  borderRadius: 10,
  backgroundColor: '#fff',
  color:'#fff',
  
},


});

