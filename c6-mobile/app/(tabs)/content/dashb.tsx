import { Image, ScrollView, View, Text, TextInput, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import {styles} from '@/styles/main';
import { useNavigation } from '@react-navigation/native';

export default function DashBoard() {

  function MyButton() {

   const navigation = useNavigation();
    };
  
    const Dashb2= ()=> {navigation.navigate('/(tabs)/content/dashb2')};

    return(
    
      <ScrollView style={{margin:5, borderRadius:10, }}>
      <View>
      <Image source={require('@/assets/images/doctor.jpg')} style={{ width: 490, height: 500, alignItems:'center' }}  />  
      </View>
      <View style={{backgroundColor:'#fff', margin:20, borderRadius:10, padding:25, alignItems:'center'}}>
      <Text style={{fontSize:25}}>More Comfortable Chat</Text>
      <Text style={{fontSize:25}}>With the Doctor</Text>
      <Text style={{fontSize:12}}>Book an appointment with doctor via an appointment letter and get consultation</Text>
      </View>  
      <View>
        <TouchableOpacity style={styles.box} onPress={Dashb2}>
        <Text style={styles.text2}>Get Started </Text></TouchableOpacity>
        </View>  
       </ScrollView>
    
    );
  
}
