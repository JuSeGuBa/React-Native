import CalculatorButton from "@/components/CalculatorButton";
import ThemeText from "@/components/ThemeText";
import { Colors } from "@/constants/theme";
import { useCalculator } from "@/hooks/usecalculator";
import { globalStyles } from "@/styles/global-styles";
import React from "react";
import { View } from "react-native";

const CalculatorApp = () => {
  const {
    formula,
    prevnumber,
    buildNumber,
    clean,
    toggleSign,
    deleteLast,
    divideOperation,
    multiplyOperation,
    subtractOperation,
    addOperation,
    calculatSubResut,
    calculateResult,
  } = useCalculator();

  return (
    <View style={globalStyles.calculatorContainer}>
      {/* Resultados */}
      <View style={{ padding: 30, paddingBottom: 20 }}>
        <ThemeText variant="h1">{formula}</ThemeText>

        {formula === prevnumber ? (
          <ThemeText variant="h2"> </ThemeText>
        ) : (
          <ThemeText variant="h2">{prevnumber}</ThemeText>
        )}
      </View>
      {/* fias de botones */}

      <View style={globalStyles.row}>
        {/* linea 1 */}
        <CalculatorButton
          label="C"
          blackText
          color={Colors.lightGray}
          onPress={clean}
        ></CalculatorButton>
        <CalculatorButton
          label="+/-"
          blackText
          color={Colors.lightGray}
          onPress={toggleSign}
        ></CalculatorButton>
        <CalculatorButton
          label="del"
          blackText
          color={Colors.lightGray}
          onPress={deleteLast}
        ></CalculatorButton>
        <CalculatorButton
          label="÷"
          color={Colors.orange}
          onPress={divideOperation}
        ></CalculatorButton>
      </View>
      {/* linea 2 */}
      <View style={globalStyles.row}>
        <CalculatorButton
          label="7"
          onPress={() => buildNumber("7")}
        ></CalculatorButton>
        <CalculatorButton
          label="8"
          onPress={() => buildNumber("8")}
        ></CalculatorButton>
        <CalculatorButton
          label="9"
          onPress={() => buildNumber("9")}
        ></CalculatorButton>
        <CalculatorButton
          label="x"
          color={Colors.orange}
          onPress={multiplyOperation}
        ></CalculatorButton>
      </View>
      {/* linea 3 */}
      <View style={globalStyles.row}>
        <CalculatorButton
          label="4"
          onPress={() => buildNumber("4")}
        ></CalculatorButton>
        <CalculatorButton
          label="5"
          onPress={() => buildNumber("5")}
        ></CalculatorButton>
        <CalculatorButton
          label="6"
          onPress={() => buildNumber("6")}
        ></CalculatorButton>
        <CalculatorButton
          label="-"
          color={Colors.orange}
          onPress={subtractOperation}
        ></CalculatorButton>
      </View>
      {/* linea 4 */}
      <View style={globalStyles.row}>
        <CalculatorButton
          label="1"
          onPress={() => buildNumber("1")}
        ></CalculatorButton>
        <CalculatorButton
          label="2"
          onPress={() => buildNumber("2")}
        ></CalculatorButton>
        <CalculatorButton
          label="3"
          onPress={() => buildNumber("3")}
        ></CalculatorButton>
        <CalculatorButton
          label="+"
          color={Colors.orange}
          onPress={addOperation}
        ></CalculatorButton>
      </View>
      {/* linea 5 */}
      <View style={globalStyles.row}>
        <CalculatorButton
          label="0"
          doubleSize
          onPress={() => buildNumber("0")}
        ></CalculatorButton>
        <CalculatorButton
          label="."
          onPress={() => buildNumber(".")}
        ></CalculatorButton>

        <CalculatorButton
          label="="
          color={Colors.orange}
          onPress={calculateResult}
        ></CalculatorButton>
      </View>
    </View>
  );
};

export default CalculatorApp;
