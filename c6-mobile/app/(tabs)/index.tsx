import { Image, ScrollView, View, Text, TextInput, TouchableOpacity } from 'react-native';
import { useState } from "react"; 
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import useStore from '@/store/useStore';

import {styles} from '@/styles/main';



export default function Login() {
  const [greeting, setGreeting] = useState("Welcome")
  const [inputValue, setInputValue] = useState("");
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [logBox, setLogBox] = useState('');


  function MyButton() {
    
  const navigation = useNavigation();
  };

  const Dash= ()=> {navigation.navigate('/(tabs)/content/dashb')};
  const Signup= () => {navigation.navigate('/(tabs)/content/signup')};
  const Forgotpass= () => {navigation.navigate('/(tabs)/content/forgotpass')};

  const user2 = useStore((state: any) => state.user2)
 const setUser2 = useStore((state: any) => state.setUser2)

 const handleLogin = () => {
        if (user2.email=='mike@gmail.com'){
          navigation.navigate('/(tabs)/content/dashb');     
        } else{
            alert("Wrong credential!, Please try again");
        }
    }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={{padding:20}}>
        <View><Text style={styles.text}>Hello!</Text>
        <Text style={styles.text1}>Welcome</Text>
        <Text style={{fontSize:18}}>Email or Mobile Number</Text>
        </View>
        <TextInput value={user2.email} onChangeText={(value) => setUser2({...user2, email: value})} placeholder="example@example.com" style={styles.input} keyboardType='email-address'/>
        
        <View>
        <Text style={{fontSize:18}}>Password</Text>
        <TextInput secureTextEntry value={user2.password} onChangeText={(value) => setUser2({...user2, password: value})} placeholder="*************" style={styles.input}/>
        <Text style={styles.textright}><Text style={styles.link} onPress={Forgotpass}>Forgot Password</Text></Text>
        </View>
        <View>
        <TouchableOpacity style={styles.box} onPress={handleLogin}>
        <Text style={styles.text2}>Log In </Text></TouchableOpacity>
        </View>
        <Text style={styles.textcenter}>or</Text>
        
        <View>
        <Text style={styles.textcenter}>Don't have an account? <Text style={styles.link} onPress={Signup}>Sign up</Text></Text> 
        </View>
        
      </ScrollView>
    </SafeAreaView>
  );
}