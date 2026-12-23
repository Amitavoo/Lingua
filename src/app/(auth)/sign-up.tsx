import { useSignUp, useSSO } from "@clerk/expo";
import { Image as ExpoImage } from "expo-image";
import { Link, useRouter } from "expo-router";
import { styled } from "nativewind";
import { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { VerificationModal } from "@/components/VerificationModal";
import { images } from "@/constants/images";
import {
  authenticateWithSSO,
  getClerkErrorMessage,
  type SocialStrategy,
} from "@/lib/clerk";
import { colors, fontFamilies, radii, shadows, spacing } from "@/theme";

const Image = styled(ExpoImage, { className: "style" });

export default function SignUpScreen() {
  const router = useRouter();
  const { signUp, fetchStatus } = useSignUp();
  const { startSSOFlow } = useSSO();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [modalVisible, setModalVisible] = useState(false);

  const isBusy = fetchStatus === "fetching";

  const handleSignUpPress = async () => {
    const trimmedEmail = email.trim();
    if (!trimmedEmail || !password) {
      setErrorMessage("Please enter both your email and password.");
      return;
    }

    setErrorMessage(null);

    try {
      const { error: createError } = await signUp.password({
        emailAddress: trimmedEmail,
        password,
      });

      if (createError) {
        setErrorMessage(getClerkErrorMessage(createError));
        return;
      }

      const { error: sendError } = await signUp.verifications.sendEmailCode();
      if (sendError) {
        setErrorMessage(getClerkErrorMessage(sendError));
        return;
      }

      setModalVisible(true);
    } catch (err) {
      setErrorMessage(getClerkErrorMessage(err));
    }
  };

  const handleVerifyCode = async (code: string): Promise<string | null> => {
    try {
      const { error } = await signUp.verifications.verifyEmailCode({ code });
      if (error) {
        return getClerkErrorMessage(error, "Invalid verification code.");
      }

      if (signUp.status === "complete") {
        await signUp.finalize({
          navigate: async () => {
            router.replace("/");
          },
        });
        return null;
      }

      return "Verification incomplete. Please try again.";
    } catch (err) {
      return getClerkErrorMessage(err, "Unable to verify code.");
    }
  };

  const handleSocialAuth = async (strategy: SocialStrategy) => {
    setErrorMessage(null);
    try {
      const completed = await authenticateWithSSO(startSSOFlow, strategy);
      if (completed) {
        router.replace("/");
      }
    } catch (err) {
      setErrorMessage(getClerkErrorMessage(err));
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ flex: 1 }}
      >
        <ScrollView
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={{
            flexGrow: 1,
            paddingHorizontal: spacing.lg,
            paddingTop: spacing.md,
            paddingBottom: spacing.xl,
            justifyContent: "space-between",
          }}
        >
          {/* Top bar */}
          <View className="flex-row items-center justify-between">
            <TouchableOpacity
              onPress={() => router.back()}
              activeOpacity={0.7}
              className="rounded-xl border border-border bg-surface px-3 py-1.5"
            >
              <Text className="font-poppins-semibold text-xs text-ink-secondary">
                ← Back
              </Text>
            </TouchableOpacity>

            <View className="flex-row items-center gap-2">
              <Image
                source={images.mascotLogo}
                className="h-7 w-7"
                contentFit="contain"
              />
              <Text className="font-poppins-bold text-lg text-primary">
                lingua
              </Text>
            </View>

            <View className="w-14" />
          </View>

          {/* Hero mascot & copy */}
          <View className="my-5 items-center">
            <View className="mb-3 h-32 w-32 items-center justify-center rounded-full bg-primary-light">
              <Image
                source={images.mascotAuth}
                className="h-28 w-28"
                contentFit="contain"
              />
            </View>

            <Text className="duo-heading text-center">Create your profile</Text>
            <Text className="duo-body mt-1.5 text-center">
              Save your progress and start learning with your AI tutor.
            </Text>
          </View>

          {/* Email + Password form */}
          <View className="gap-3">
            <View>
              <Text className="duo-caption mb-1.5">Email address</Text>
              <TextInput
                value={email}
                onChangeText={setEmail}
                placeholder="you@example.com"
                placeholderTextColor={colors.inkMuted}
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
                editable={!isBusy}
                style={{
                  backgroundColor: colors.surface,
                  borderWidth: 2,
                  borderColor: colors.border,
                  borderRadius: radii.lg,
                  paddingHorizontal: spacing.lg,
                  paddingVertical: 14,
                  fontFamily: fontFamilies.regular,
                  fontSize: 15,
                  color: colors.ink,
                }}
              />
            </View>

            <View>
              <Text className="duo-caption mb-1.5">Password</Text>
              <TextInput
                value={password}
                onChangeText={setPassword}
                placeholder="Create a password"
                placeholderTextColor={colors.inkMuted}
                secureTextEntry
                autoCapitalize="none"
                editable={!isBusy}
                style={{
                  backgroundColor: colors.surface,
                  borderWidth: 2,
                  borderColor: colors.border,
                  borderRadius: radii.lg,
                  paddingHorizontal: spacing.lg,
                  paddingVertical: 14,
                  fontFamily: fontFamilies.regular,
                  fontSize: 15,
                  color: colors.ink,
                }}
              />
            </View>

            {errorMessage ? (
              <Text className="font-poppins-medium text-xs text-danger">
                {errorMessage}
              </Text>
            ) : null}

            <TouchableOpacity
              activeOpacity={0.85}
              disabled={isBusy}
              onPress={handleSignUpPress}
              className="duo-btn duo-btn--primary mt-2"
              style={shadows.button}
            >
              <Text className="duo-btn__label duo-btn__label--inverse">
                {isBusy ? "CREATING ACCOUNT..." : "CREATE ACCOUNT"}
              </Text>
            </TouchableOpacity>
          </View>

          {/* Divider & Social auth UI */}
          <View className="my-5">
            <View className="mb-4 flex-row items-center gap-3">
              <View className="h-[1px] flex-1 bg-border" />
              <Text className="duo-caption">OR</Text>
              <View className="h-[1px] flex-1 bg-border" />
            </View>

            <View className="gap-3">
              <TouchableOpacity
                activeOpacity={0.85}
                disabled={isBusy}
                onPress={() => handleSocialAuth("oauth_google")}
                className="duo-btn duo-btn--outline"
              >
                <Text className="duo-btn__label duo-btn__label--ink">
                  CONTINUE WITH GOOGLE
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                activeOpacity={0.85}
                disabled={isBusy}
                onPress={() => handleSocialAuth("oauth_apple")}
                className="duo-btn duo-btn--outline"
              >
                <Text className="duo-btn__label duo-btn__label--ink">
                  CONTINUE WITH APPLE
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Footer link to Sign In */}
          <View className="flex-row items-center justify-center gap-1.5">
            <Text className="duo-body">Already have an account?</Text>
            <Link href="/(auth)/sign-in" asChild>
              <TouchableOpacity activeOpacity={0.7}>
                <Text className="font-poppins-bold text-sm text-primary">
                  Sign in
                </Text>
              </TouchableOpacity>
            </Link>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>

      <VerificationModal
        visible={modalVisible}
        email={email}
        onClose={() => setModalVisible(false)}
        onVerify={handleVerifyCode}
      />
    </SafeAreaView>
  );
}
