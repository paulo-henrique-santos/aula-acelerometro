import TelaFimDeJogo from "@/components/TelaFimDeJogo";
import TelaInicio from "@/components/TelaInicio";
import TelaVoceGanhou from "@/components/TelaVoceGanhou";
import { Text, View } from "react-native";

export default function Index() {
  return (
    <View style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <TelaVoceGanhou />
    </View>
  );
}
