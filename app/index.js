import * as SplashScreen from "expo-splash-screen";
import { useFonts } from "expo-font";
import { LinearGradient } from "expo-linear-gradient";
import { StatusBar } from "expo-status-bar";
import { useEffect } from "react";
import {
  ImageBackground,
  View,
  StyleSheet,
  Text,
  Image,
  ScrollView,
  TextInput,
  Pressable,
} from "react-native";
import { router } from "expo-router";

SplashScreen.preventAutoHideAsync();

export default function App() {
  const [loaded, error] = useFonts({
    font_1_Bold: require("../assets/fonts/DancingScript-Bold.ttf"),
    font_1_Medium: require("../assets/fonts/DancingScript-Medium.ttf"),
    font_1_Regular: require("../assets/fonts/DancingScript-Regular.ttf"),
    font_2_Bold: require("../assets/fonts/SignikaNegative-Bold.ttf"),
    font_2_Light: require("../assets/fonts/SignikaNegative-Light.ttf"),
    font_2_Medium: require("../assets/fonts/SignikaNegative-Medium.ttf"),
    font_2_Regular: require("../assets/fonts/SignikaNegative-Regular.ttf"),
  });

  useEffect(() => {
    if (loaded || error) {
      SplashScreen.hideAsync();
    }
  }, [loaded, error]);

  if (!loaded && !error) {
    return null;
  }

  const logoPath = require("../assets/a_logo.png");

  return (
    <LinearGradient
      colors={["#87cefa", "#6a5acd"]}//
      style={stylesheet.background}
    >
      <StatusBar hidden={true} />
      <ScrollView>
        <View style={stylesheet.v1}>
         
            <View style={stylesheet.v3}>
              <Image source={logoPath} style={stylesheet.logo} />
            </View>
            <View style={stylesheet.v2}>
              <Text style={stylesheet.text1}>Aqua Feeder</Text>
              <Text style={stylesheet.text2}>Never miss a feeding again with our automated fish feeder.</Text>
            </View>
          
            <View style={stylesheet.v4}>
              <Text style={stylesheet.text3}>Device ID</Text>
              <TextInput style={stylesheet.input1}/>
            </View>
            
            <View style={stylesheet.v5}>
            <Pressable 
              style={stylesheet.pressable1} 
              onPress={()=>{
                router.replace("/feed")
              }}
              >
              <Text style={stylesheet.text4}>Let's Feed</Text>
              </Pressable>
            </View>
             
          </View>
       
      </ScrollView>
    </LinearGradient>
  );
}

const stylesheet = StyleSheet.create({
  background: {
    flex: 1,
    justifyContent: "center",
    padding:5
    // backgroundColor:"blue"
  },
  pressable1:{
    height:50,
    backgroundColor:"white",//#8000FF
    alignItems:"center",
    // paddingTop:20,
    width:"50%",
    // borderWidth: 2,
    borderRadius: 50,
    // paddingTop:10,
    justifyContent:"center"
  },
  
  
  input1: {
    width: "50%",
    height: 40,
    borderWidth: 2,
    borderRadius: 50,
    paddingStart:15,
    fontSize: 17,
    paddingBottom:5,
    fontFamily:"font_2_Medium",

  },
  v1: {
    flex: 1,
    justifyContent:"center",
    alignItems:"center",
    // backgroundColor:"white"
  },
  v2: {
    flex: 2,
    alignItems: "center",
    paddingBottom:25,
    // backgroundColor: "orange",
    // padding: 5,
  },
  text1: {
    fontFamily: "font_1_Bold",
    fontSize: 50,
    // position:"absolute"
  },
  text2: {
    fontSize: 12,
    paddingBottom:5,
    fontFamily:"font_2_Light",
    paddingStart:15
    // fontWeight:"bold"

  },
  text3: {
    fontSize: 25,
    paddingBottom:5,
    // fontWeight:"bold"
    fontFamily:"font_2_Medium"
  },
  text4: {
    fontSize: 18,
    paddingBottom:5,
    // fontWeight:"bold"
    fontFamily:"font_2_Bold"
  },
  
  logo: {
    width: 180,
    height: 180,
    // gap: 5,
    // position:"absolute"
    padding:5,
  },
  v3: {
    flex: 3,
    justifyContent: "center",
    alignSelf: "center",
    // backgroundColor: "yellow",
  },
  v4: {
    width:"100%",
    height:100,
    //  position:"absolute",
    // backgroundColor: "pink",
    justifyContent: "center",
     alignItems:"center",
     paddingBottom:5
    //  gap:5
  },
  v5: {
    width:"100%",
    height:100,
    // flex: 5,
    justifyContent: "center",
    // backgroundColor: "green",
    paddingTop:5,
    borderRadius:25,
    borderColor:"white",
    // borderWidth:3,
    // rowGap:50,
    // paddingHorizontal:10,
    // paddingVertical:30
    alignItems:"center"
  }
});
