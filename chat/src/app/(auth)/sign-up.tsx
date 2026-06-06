import React, { useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { Colors } from "@/constants/colors";
import { Link } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

import {
  StyleSheet,
  Text,
  TextInput,
  View,
  ActivityIndicator,
  Alert,
  Button,
  ScrollView,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  Pressable,
} from "react-native";
import { useAuth } from "@/contexts/auth-context";

const SignUpScreen = () => {
  const { signUp } = useAuth();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [securetext, setSecureText] = useState(true);

  const onSignUp = async () => {
    try {
      if (!name || !email || !password) {
        setError("Please fill in all fields.");
        return;
      }
      setLoading(true);
      setError(null);
      const result = await signUp(name, email, password);
      if (result) {
        setError(result);
      }
    } catch (error) {
      setError("An error occurred while signing up.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: Colors.background }}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ flex: 1 }}
      >
        <ScrollView
          contentContainerStyle={{
            flex: 1,
            justifyContent: "center",
            alignItems: "center",
            padding: 20,
          }}
          keyboardShouldPersistTaps="handled"
        >
          <Ionicons
            name="chatbubbles"
            size={64}
            color={Colors.primary}
            style={{
              padding: 3,
              // borderWidth: 1,
              // borderColor: Colors.primary,
              // borderRadius: 19,
              // backgroundColor: Colors.primary,
            }}
            // style={{ marginBottom: 10 }}
          />
          <View style={{ width: "100%", maxWidth: 400 }}>
            <Text
              style={{
                fontSize: 32,
                fontWeight: "bold",
                color: Colors.textPrimary,
                textAlign: "center",
                marginBottom: 8,
              }}
            >
              Create Account
            </Text>
            <Text
              style={{
                fontSize: 16,
                color: Colors.textSecondary,
                textAlign: "center",
                marginBottom: 32,
              }}
            >
              Sign Up to Start Chatting
            </Text>

            {error && (
              <View
                style={{
                  backgroundColor: Colors.errorMuted,
                  padding: 12,
                  borderRadius: 8,
                  marginBottom: 16,
                  borderWidth: 1,
                  borderColor: Colors.error,
                }}
              >
                <Text style={{ color: Colors.error, textAlign: "center" }}>
                  {error}
                </Text>
              </View>
            )}

            <View style={{ marginBottom: 16 }}>
              <Text
                style={{
                  color: Colors.textPrimary,
                  fontSize: 14,
                  marginBottom: 8,
                  fontWeight: "500",
                }}
              >
                Name
              </Text>
              <TextInput
                style={{
                  backgroundColor: Colors.surface,
                  borderWidth: 1,
                  borderColor: Colors.border,
                  color: Colors.textPrimary,
                  padding: 14,
                  borderRadius: 12,
                  fontSize: 16,
                }}
                placeholder="Your Name"
                placeholderTextColor={Colors.textMuted}
                value={name}
                onChangeText={setName}
                autoCapitalize="words"
                autoComplete="name"
              />
            </View>
            <View style={{ marginBottom: 16 }}>
              <Text
                style={{
                  color: Colors.textPrimary,
                  fontSize: 14,
                  marginBottom: 8,
                  fontWeight: "500",
                }}
              >
                Email Address
              </Text>
              <TextInput
                style={{
                  backgroundColor: Colors.surface,
                  borderWidth: 1,
                  borderColor: Colors.border,
                  color: Colors.textPrimary,
                  padding: 14,
                  borderRadius: 12,
                  fontSize: 16,
                }}
                placeholder="Enter your email"
                placeholderTextColor={Colors.textMuted}
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
                autoComplete="email"
              />
            </View>

            <View style={{ marginBottom: 24 }}>
              <Text
                style={{
                  color: Colors.textPrimary,
                  fontSize: 14,
                  marginBottom: 8,
                  fontWeight: "500",
                }}
              >
                Password
              </Text>
              <View
                style={{
                  backgroundColor: Colors.surface,
                  borderWidth: 1,
                  borderColor: Colors.border,
                  borderRadius: 12,
                  flexDirection: "row",
                  alignItems: "center",
                  paddingHorizontal: 14,
                }}
              >
                <TextInput
                  style={{
                    flex: 1,
                    color: Colors.textPrimary,
                    paddingVertical: 14,
                    fontSize: 16,
                  }}
                  placeholder="Enter your password"
                  placeholderTextColor={Colors.textMuted}
                  value={password}
                  onChangeText={setPassword}
                  secureTextEntry={securetext}
                  autoComplete="password"
                />
                <Pressable onPress={() => setSecureText(!securetext)}>
                  <Ionicons
                    name={securetext ? "eye-off-outline" : "eye-outline"}
                    size={20}
                    color={Colors.textMuted}
                  />
                </Pressable>
              </View>
            </View>

            <Pressable
              style={({ pressed }) => ({
                backgroundColor: pressed ? Colors.primaryLight : Colors.primary,
                padding: 16,
                borderRadius: 12,
                alignItems: "center",
                marginBottom: 20,
                opacity: loading ? 0.7 : 1,
              })}
              onPress={onSignUp}
              disabled={loading}
            >
              {loading ? (
                <ActivityIndicator color={Colors.bgWhite} />
              ) : (
                <Text
                  style={{
                    color: "#fff",
                    fontSize: 16,
                    fontWeight: "bold",
                  }}
                >
                  Sign Up
                </Text>
              )}
            </Pressable>

            <View
              style={{
                flexDirection: "row",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <Text style={{ color: Colors.textSecondary, marginRight: 4 }}>
                Already have an account?
              </Text>
              <Link href="/(auth)/sign-in" asChild>
                <Text
                  style={{
                    color: Colors.primary,
                    // fontSize: 15,
                    fontWeight: "600",
                  }}
                >
                  Sign In
                </Text>
              </Link>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default SignUpScreen;

const styles = StyleSheet.create({});
