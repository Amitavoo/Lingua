import { Image as ExpoImage } from "expo-image";
import { useRouter } from "expo-router";
import { styled } from "nativewind";
import { useState } from "react";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { images } from "@/constants/images";
import { languages } from "@/data/languages";
import { colors, shadows, spacing } from "@/theme";
import type { LanguageCode } from "@/types/learning";

const Image = styled(ExpoImage, { className: "style" });

export default function LanguageSelectionScreen() {
  const router = useRouter();
  const [selectedCode, setSelectedCode] = useState<LanguageCode>(
    languages[0]?.code ?? "es",
  );

  const selectedLanguage = languages.find(
    (language) => language.code === selectedCode,
  );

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

          <Text className="font-poppins-bold text-base text-ink">
            Select Language
          </Text>

          <View className="w-14" />
        </View>

        {/* Earth hero */}
        <View className="my-5 items-center">
          <View className="mb-4 h-36 w-36 items-center justify-center rounded-full bg-secondary-light">
            <Image
              source={images.earth}
              className="h-28 w-28"
              contentFit="contain"
            />
          </View>

          <Text className="duo-heading text-center">
            What do you want{"\n"}to learn?
          </Text>
          <Text className="duo-body mt-2 max-w-[300px] text-center">
            Choose a language to start your daily AI-powered lessons.
          </Text>
        </View>

        {/* Hardcoded language options */}
        <View className="mb-6 gap-3">
          {languages.map((language) => {
            const isSelected = language.code === selectedCode;

            return (
              <TouchableOpacity
                key={language.code}
                activeOpacity={0.85}
                onPress={() => setSelectedCode(language.code)}
                className={`duo-card flex-row items-center justify-between ${
                  isSelected ? "duo-card--primary" : ""
                }`}
                style={shadows.card}
              >
                <View className="flex-1 flex-row items-center gap-3.5 pr-3">
                  <View
                    className={`h-12 w-12 items-center justify-center rounded-2xl ${
                      isSelected ? "bg-surface" : "bg-surface-muted"
                    }`}
                  >
                    <Text className="text-2xl">{language.flag}</Text>
                  </View>

                  <View className="flex-1">
                    <View className="flex-row items-center gap-2">
                      <Text className="duo-title">{language.name}</Text>
                      <Text className="duo-caption">{language.nativeName}</Text>
                    </View>
                    <Text className="duo-body mt-0.5" numberOfLines={2}>
                      {language.description}
                    </Text>
                  </View>
                </View>

                <View
                  className={`duo-badge ${
                    isSelected ? "duo-badge--primary" : ""
                  }`}
                >
                  <Text
                    className={`duo-badge__text ${
                      isSelected ? "text-primary-dark" : "text-ink-muted"
                    }`}
                  >
                    {isSelected ? "Selected" : language.greeting}
                  </Text>
                </View>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Confirmation button */}
        <TouchableOpacity
          activeOpacity={0.85}
          onPress={() => router.replace("/")}
          className="duo-btn duo-btn--primary"
          style={shadows.button}
        >
          <Text className="duo-btn__label duo-btn__label--inverse">
            CONFIRM {selectedLanguage?.name.toUpperCase() ?? "LANGUAGE"}
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}
