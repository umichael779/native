import { ScrollView, View, Text, TextInput, TouchableOpacity } from 'react-native';
import { useState } from "react"; 
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';

import {styles} from '@/styles/main';



export default function Signup() {
  const [inputValue, setInputValue] = useState("");
  
  function MyButton() {
  const navigation = useNavigation();
  };

  const Login = () => {navigation.navigate('/(tabs)')};
  const Signup = () => {navigation.navigate('/(tabs)/content/signup')};
  

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        <View><Text style={styles.text}>New Account</Text>
        
        <Text style={{fontSize:18}}>Full name</Text>
        </View>
        <TextInput placeholder="example@example.com" style={styles.input} keyboardType='email-address'/>
        <View>
        <Text style={{fontSize:18}}>Password</Text>
        <TextInput secureTextEntry value={inputValue} onChangeText={(val) => {setInputValue(val);}} autoCapitalize="characters" placeholder="*************" style={styles.input}/>
        <Text style={{fontSize:18}}>Email</Text>
        <TextInput placeholder="example@example.com" style={styles.input} keyboardType='email-address'/>
        <Text style={{fontSize:18}}>Mobile Number</Text>
        <TextInput placeholder="example@example.com" style={styles.input} keyboardType='numeric'/>
         <Text style={{fontSize:18}}>Date Of Birth</Text>
        <TextInput placeholder="DD/MM/YY" style={styles.input} keyboardType='numeric'/>
        <Text style={styles.textcenter}>By continuing, you agree to</Text>
        <Text style={styles.textcenter}><Text style={styles.link}> Terms of use </Text> and <Text style={styles.link}> Privacy Policy.</Text></Text>
        </View>
        
        <View>
        <TouchableOpacity style={styles.box} onPress={Signup}>
        <Text style={styles.text2}>Sign Up </Text></TouchableOpacity>
        <Text style={styles.textcenter}>or sign up with</Text>
        </View>
        
        <View>
        <Text style={styles.textcenter}>Already have an account?<Text style={styles.link} onPress={Login}>Log in</Text></Text> 
        </View>
        
      </ScrollView>
    </SafeAreaView>
  );
}