import { Image as ExpoImage } from "expo-image";
import { Link } from "expo-router";
import { styled } from "nativewind";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { images } from "@/constants/images";
import { colors, shadows, spacing } from "@/theme";

const Image = styled(ExpoImage, { className: "style" });

export default function Index() {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          flexGrow: 1,
          paddingHorizontal: spacing.lg,
          paddingTop: spacing.md,
          paddingBottom: spacing.xl,
          justifyContent: "space-between",
        }}
      >
        {/* Top status pills */}
        <View className="flex-row items-center justify-between">
          <View className="duo-badge duo-badge--primary">
            <Image
              source={images.streakFire}
              className="h-4 w-4"
              contentFit="contain"
            />
            <Text className="duo-badge__text text-primary-dark">7 Day Streak</Text>
          </View>

          <View className="duo-badge duo-badge--secondary">
            <Image
              source={images.treasure}
              className="h-4 w-4"
              contentFit="contain"
            />
            <Text className="duo-badge__text text-secondary-dark">350 XP</Text>
          </View>
        </View>

        {/* Hero mascot & welcome copy */}
        <View className="my-6 items-center">
          <View className="mb-4 h-52 w-52 items-center justify-center rounded-full bg-primary-light">
            <Image
              source={images.mascotWelcome}
              className="h-48 w-48"
              contentFit="contain"
            />
          </View>

          <Text className="duo-heading text-center">
            lingua
          </Text>
          <Text className="duo-body mt-2 max-w-[300px] text-center">
            Bite-sized video, voice, and chat lessons tailored to your daily pace.
          </Text>
        </View>

        {/* Lesson preview card */}
        <View className="duo-card mb-6" style={shadows.card}>
          <View className="mb-3 flex-row items-center justify-between">
            <View className="flex-row items-center gap-3">
              <View className="h-11 w-11 items-center justify-center rounded-xl bg-secondary-light">
                <Image
                  source={images.earth}
                  className="h-7 w-7"
                  contentFit="contain"
                />
              </View>
              <View>
                <Text className="duo-title">Daily Goal</Text>
                <Text className="duo-caption">Unit 1 · Everyday Greetings</Text>
              </View>
            </View>

            <View className="duo-badge duo-badge--success">
              <Text className="duo-badge__text text-success-dark">65%</Text>
            </View>
          </View>

          <View className="duo-progress__track">
            <View className="duo-progress__fill w-[65%]" />
          </View>
        </View>

        {/* Action buttons */}
        <View className="gap-3">
          <Link href="/onboarding" asChild>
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

          <Link href="/language-selection" asChild>
            <TouchableOpacity
              activeOpacity={0.85}
              className="duo-btn duo-btn--secondary"
              style={shadows.button}
            >
              <Text className="duo-btn__label duo-btn__label--inverse">
                CHOOSE LANGUAGE
              </Text>
            </TouchableOpacity>
          </Link>

          <TouchableOpacity
            activeOpacity={0.85}
            className="duo-btn duo-btn--outline"
          >
            <Text className="duo-btn__label duo-btn__label--primary">
              I ALREADY HAVE AN ACCOUNT
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
