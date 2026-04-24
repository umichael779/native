import { MyContext } from "@/context/AuthContext";
import { useContext } from "react";
import { ScrollView, Text, View } from "react-native";
import useStore from "@/store/useStore";

export default function Profile(){
  //  const {user} = useContext(MyContext);

    const user = useStore((state:any) => state.user)
    
    return(
        <ScrollView>
        <View>
        <Text>Welcome to the tabs profile page</Text>
        <Text>{user.name}</Text>
        <Text>{user.email}</Text>
        <Text>{user.age}</Text>
        </View>
        </ScrollView>
    )
}