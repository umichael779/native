import { ScrollView, View, Text, TextInput, TouchableOpacity } from 'react-native';
import { useState } from "react"; 
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';

import {styles} from '@/styles/main';



export default function ForgotPass() {
  
  const [inputValue, setInputValue] = useState("");
 
  function MyButton() {
    
  const navigation = useNavigation();
  };

  const Submit= () => {navigation.navigate('/(tabs)')};
  
  

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        <View><Text style={styles.text}>Set Password</Text>
        <Text style={{fontSize:14}}>Ensure you entered a match password</Text>
        <Text style={{fontSize:18}}>Password</Text>
        </View>
        <TextInput secureTextEntry autoCapitalize="characters" placeholder="*************" style={styles.input}/>
        <View>
        <Text style={{fontSize:18}}>Confirm Password</Text>
        <TextInput secureTextEntry autoCapitalize="characters" placeholder="*************" style={styles.input}/>
        </View>
        <View>
        <TouchableOpacity style={styles.box} onPress={Submit}>
        <Text style={styles.text2}>Create New Password </Text></TouchableOpacity>
        </View>    
              
      </ScrollView>
    </SafeAreaView>
  );
}