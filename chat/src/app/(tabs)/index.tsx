import { Pressable, StyleSheet, Text, View } from "react-native";
import React from "react";
import { Link } from "expo-router";

const HomeScreen = () => {
  const pinkBackend = async () => {
    const res = await fetch("http://192.168.1.6:3000");
    const data = await res.text();
    console.log(data);
  };

  return (
    <View>
      <Text>HomeScreen</Text>
      <Pressable style={styles.btn} onPress={pinkBackend}>
        <Text style={{ color: "pink" }}>Ping Backend</Text>
      </Pressable>
      <Link href="/(auth)/sign-in">
        <Text>Go to Sign In</Text>
      </Link>
      <Link href="/(auth)/sign-up">
        <Text>Go to Sign Up</Text>
      </Link>
    </View>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  btn: {
    backgroundColor: "black",
    // width: 140,
    borderRadius: 4,
    padding: 6,
    margin: "auto",
  },
});
