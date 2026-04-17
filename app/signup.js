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
          <View>
            <View style={stylesheet.v3}>
              <Image source={logoPath} style={stylesheet.logo} />
            </View>
            <View style={stylesheet.v2}>
              <Text style={stylesheet.text1}>Aqua Feeder</Text>
            </View>
           
          </View>
          
          <View style={stylesheet.v5}>

            <ScrollView style={stylesheet.scrollview}>
            <View style={stylesheet.v4}>
              <Text style={stylesheet.text3}>Sign Up</Text>
            </View>
            <TextInput style={stylesheet.input} editable={false}/>
              <Text style={stylesheet.text2}>Email</Text>
              <TextInput style={stylesheet.input1} />
              <Text style={stylesheet.text2}>Password</Text>
              <TextInput style={stylesheet.input1} />
              <View style={stylesheet.v6}>
              <Pressable 
              style={stylesheet.pressable1}
              >
                <Text style={stylesheet.text4}
                onPress={()=>{
                    router.router("/")
                }}
                >Submit</Text>
              </Pressable>
              <Pressable style={stylesheet.pressable2}>
                <Text style={stylesheet.text5}
                onPress={()=>{
                    router.replace("/");
                  }}>Go to Log In</Text>
              </Pressable>
              </View>
              
            </ScrollView>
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
    padding:10,
    width:"50%",
    // borderWidth: 2,
    borderRadius: 50,
    // paddingTop:10,
    // justifyContent:"center"
  },
  pressable2:{
    height:50,
    // backgroundColor:"purple",
    alignItems:"center",
    padding:10
  },
  input:{
    width:"50%",
    height:40,
    borderColor:"black",
    borderWidth:2,
    alignSelf:"center",
    borderRadius:50,
    paddingStart:10,
    fontSize: 16,
    paddingBottom:5,
    fontFamily:"font_2_Regular",

    // position:"absolute"
  },
  input1: {
    width: "100%",
    height: 50,
    borderWidth: 2,
    borderRadius: 50,
    paddingStart:15,
    fontSize: 17,
    paddingBottom:5,
    fontFamily:"font_2_Medium",

  },
  v1: {
    flex: 1,
    // backgroundColor:"white"
  },
  v2: {
    flex: 2,
    alignItems: "center",
    // backgroundColor: "orange",
    padding: 5,
  },
  text1: {
    fontFamily: "font_1_Bold",
    fontSize: 45,
    // position:"absolute"
  },
  text2: {
    fontSize: 16,
    paddingBottom:5,
    fontFamily:"font_2_Regular",
    paddingStart:15
    // fontWeight:"bold"

  },
  text3: {
    fontSize: 30,
    paddingBottom:5,
    // fontWeight:"bold"
    fontFamily:"font_2_Bold"
  },
  text4: {
    fontSize: 18,
    paddingBottom:5,
    // fontWeight:"bold"
    fontFamily:"font_2_Bold"
  },
  text5: {
    fontSize: 18,
    paddingBottom:5,
    // fontWeight:"bold"
    fontFamily:"font_2_Regular",
  },
  logo: {
    width: 150,
    height: 150,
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
    flex: 4,
    //  position:"absolute",
    // backgroundColor: "pink",
    justifyContent: "center",
     alignItems:"center"
  },
  v5: {
    flex: 5,
    justifyContent: "center",
    // backgroundColor: "white",
    padding:20,
    borderRadius:25,
    borderColor:"white",
    borderWidth:3,
    // rowGap:50,
    // paddingHorizontal:10,
    // paddingVertical:30
    // alignItems:"center"
  },
  v6:{
    padding:10,
    // backgroundColor:"pink",
    alignItems:"center"
  },
  scrollview: {
    backgroundColor: "Orange",
  },
});
