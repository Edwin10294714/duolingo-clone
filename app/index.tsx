import { Image, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { PrimaryButton } from "@/components/PrimaryButton";
import { images } from "@/constants/images";
import { colors } from "@/theme";

export default function Index() {
  return (
    <SafeAreaView style={{ backgroundColor: colors.canvas, flex: 1 }}>
      <View className="onboarding__content">
        <View className="onboarding__brand-row">
          <Image
            className="onboarding__logo"
            resizeMode="contain"
            source={images.mascotLogo}
          />
          <Text className="onboarding__brand-text">lingua</Text>
        </View>

        <Text className="onboarding__headline">
          Your AI language{"\n"}
          <Text className="onboarding__headline-accent">teacher.</Text>
        </Text>

        <Text className="onboarding__body">
          Real conversations, personalized{"\n"}lessons, anytime, anywhere.
        </Text>

        <View className="onboarding__stage">
          <View className="onboarding__bubble onboarding__bubble--hello">
            <Text className="onboarding__bubble-text">Hello!</Text>
          </View>

          <View className="onboarding__bubble onboarding__bubble--hola">
            <Text className="onboarding__bubble-text onboarding__bubble-text--hola">
              {"\u00a1Hola!"}
            </Text>
          </View>

          <View className="onboarding__bubble onboarding__bubble--nihao">
            <Text className="onboarding__bubble-text onboarding__bubble-text--nihao">
              {"\u4f60\u597d!"}
            </Text>
          </View>

          <Image
            className="onboarding__mascot"
            resizeMode="contain"
            source={images.mascotOnboarding}
          />
        </View>

        <View className="onboarding__pagination">
          <View className="onboarding__pagination-dot onboarding__pagination-dot--active" />
          <View className="onboarding__pagination-dot" />
          <View className="onboarding__pagination-dot" />
          <View className="onboarding__pagination-dot" />
        </View>

        <View className="mt-auto">
          <PrimaryButton label="Get Started" />
        </View>
      </View>
    </SafeAreaView>
  );
}
