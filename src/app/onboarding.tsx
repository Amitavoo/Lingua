import { Image as ExpoImage } from "expo-image";
import { Link } from "expo-router";
import { styled } from "nativewind";
import { Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { images } from "@/constants/images";
import { colors, shadows } from "@/theme";

const Image = styled(ExpoImage, { className: "style" });

export default function OnboardingScreen() {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }}>
      <View className="duo-screen justify-between py-4">
        {/* Top brand header: mascot-logo + lingua */}
        <View className="flex-row items-center justify-center gap-2.5 pt-2">
          <Image
            source={images.mascotLogo}
            className="h-10 w-10"
            contentFit="contain"
          />
          <Text className="font-poppins-bold text-2xl tracking-tight text-primary">
            lingua
          </Text>
        </View>

        {/* Center mascot & onboarding copy (no pagination dots) */}
        <View className="items-center px-2">
          <View className="mb-6 h-60 w-60 items-center justify-center rounded-full bg-primary-light">
            <Image
              source={images.mascotWelcome}
              className="h-56 w-56"
              contentFit="contain"
            />
          </View>

          <Text className="duo-heading text-center">
            The fun, smart way{"\n"}to learn a language!
          </Text>
          <Text className="duo-body mt-3 max-w-[300px] text-center">
            Practice speaking, listening, and vocabulary with your AI tutor in just a few minutes a day.
          </Text>
        </View>

        {/* Bottom CTAs */}
        <View className="gap-3 pb-2">
          <Link href="/(auth)/sign-up" asChild>
            <TouchableOpacity
              activeOpacity={0.85}
              className="duo-btn duo-btn--primary"
              style={shadows.button}
            >
              <Text className="duo-btn__label duo-btn__label--inverse">
                GET STARTED
              </Text>
            </TouchableOpacity>
          </Link>

          <Link href="/(auth)/sign-in" asChild>
            <TouchableOpacity
              activeOpacity={0.85}
              className="duo-btn duo-btn--outline"
            >
              <Text className="duo-btn__label duo-btn__label--primary">
                I ALREADY HAVE AN ACCOUNT
              </Text>
            </TouchableOpacity>
          </Link>
        </View>
      </View>
    </SafeAreaView>
  );
}
