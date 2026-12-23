import { useRouter } from "expo-router";
import { type ComponentRef, useEffect, useRef, useState } from "react";
import {
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { colors, fontFamilies, radii, shadows, spacing } from "@/theme";

interface VerificationModalProps {
  visible: boolean;
  email: string;
  onClose: () => void;
}

const CODE_LENGTH = 6;

export function VerificationModal({
  visible,
  email,
  onClose,
}: VerificationModalProps) {
  const router = useRouter();
  const inputRef = useRef<ComponentRef<typeof TextInput>>(null);
  const [code, setCode] = useState("");

  useEffect(() => {
    if (visible) {
      const timer = setTimeout(() => {
        inputRef.current?.focus();
      }, 150);
      return () => clearTimeout(timer);
    }
  }, [visible]);

  const handleClose = () => {
    setCode("");
    onClose();
  };

  const handleCodeChange = (value: string) => {
    const digitsOnly = value.replace(/[^0-9]/g, "").slice(0, CODE_LENGTH);
    setCode(digitsOnly);

    if (digitsOnly.length === CODE_LENGTH) {
      setCode("");
      onClose();
      router.replace("/");
    }
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={handleClose}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{
          flex: 1,
          backgroundColor: "rgba(31, 36, 45, 0.55)",
          justifyContent: "flex-end",
          padding: spacing.lg,
        }}
      >
        <Pressable
          onPress={handleClose}
          style={{
            position: "absolute",
            top: 0,
            right: 0,
            bottom: 0,
            left: 0,
          }}
        />

        <View className="duo-card mb-2 p-6" style={shadows.card}>
          <View className="mb-2 flex-row items-center justify-between">
            <Text className="duo-title">Check your email</Text>
            <TouchableOpacity onPress={handleClose} activeOpacity={0.7}>
              <Text className="font-poppins-semibold text-sm text-ink-muted">
                Close
              </Text>
            </TouchableOpacity>
          </View>

          <Text className="duo-body mb-5">
            We sent a 6-digit verification code to{" "}
            <Text className="font-poppins-semibold text-ink">
              {email.trim() || "your email"}
            </Text>
            . Enter it below to continue.
          </Text>

          {/* Hidden numeric input driving the 6 visual digit boxes */}
          <TextInput
            ref={inputRef}
            value={code}
            onChangeText={handleCodeChange}
            keyboardType="number-pad"
            maxLength={CODE_LENGTH}
            textContentType="oneTimeCode"
            autoFocus={visible}
            caretHidden
            style={{
              position: "absolute",
              opacity: 0,
              height: 1,
              width: 1,
            }}
          />

          <Pressable
            onPress={() => inputRef.current?.focus()}
            className="mb-5 flex-row justify-between gap-2"
          >
            {Array.from({ length: CODE_LENGTH }).map((_, index) => {
              const digit = code[index] ?? "";
              const isFocused = code.length === index;

              return (
                <View
                  key={index}
                  className={`h-12 flex-1 items-center justify-center rounded-xl border-2 ${
                    isFocused
                      ? "border-primary bg-primary-light"
                      : digit
                        ? "border-ink bg-surface"
                        : "border-border bg-surface-muted"
                  }`}
                >
                  <Text
                    style={{
                      fontFamily: fontFamilies.bold,
                      fontSize: 20,
                      color: colors.ink,
                    }}
                  >
                    {digit}
                  </Text>
                </View>
              );
            })}
          </Pressable>

          <Text className="duo-caption text-center">
            Enter all 6 digits to verify automatically
          </Text>

          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => inputRef.current?.focus()}
            style={{
              marginTop: spacing.md,
              paddingVertical: spacing.sm,
              borderRadius: radii.md,
              alignItems: "center",
            }}
          >
            <Text className="font-poppins-semibold text-xs text-primary">
              Tap to open number pad
            </Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}
