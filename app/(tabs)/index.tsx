import React, { useState } from "react";
import {
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context"; // 👈 Nueva importación

// Tipos personalizados
type Operator = "+" | "-" | "*" | "/";
type CalcResult = number | "Error";

export default function App() {
  const [display, setDisplay] = useState<string>("0");
  const [firstNumber, setFirstNumber] = useState<number | null>(null);
  const [operator, setOperator] = useState<Operator | null>(null);
  const [waitingForSecond, setWaitingForSecond] = useState<boolean>(false);

  const handleNumber = (num: string) => {
    if (waitingForSecond) {
      setDisplay(num);
      setWaitingForSecond(false);
    } else {
      setDisplay(display === "0" ? num : display + num);
    }
  };

  const calculate = (a: number, b: number, op: Operator): CalcResult => {
    switch (op) {
      case "+":
        return a + b;
      case "-":
        return a - b;
      case "*":
        return a * b;
      case "/":
        return b !== 0 ? a / b : "Error";
    }
  };

  const processOperation = (currentDisplay: string, op: Operator) => {
    const current = parseFloat(currentDisplay);

    if (firstNumber === null) {
      setFirstNumber(current);
    } else if (operator) {
      const result = calculate(firstNumber, current, operator);
      if (result === "Error") {
        setDisplay("Error");
        resetState();
        return;
      }
      setFirstNumber(result);
      setDisplay(String(result));
    }
    setOperator(op);
    setWaitingForSecond(true);
  };

  const handleEqual = () => {
    if (operator && firstNumber !== null) {
      const second = parseFloat(display);
      const result = calculate(firstNumber, second, operator);

      if (result === "Error") {
        setDisplay("Error");
      } else {
        setDisplay(String(result));
      }
      resetState();
    }
  };

  const resetState = () => {
    setFirstNumber(null);
    setOperator(null);
    setWaitingForSecond(false);
  };

  const handleClear = () => {
    setDisplay("0");
    resetState();
  };

  const buttonRows: string[][] = [
    ["C", "/", "*", "-"],
    ["7", "8", "9", "+"],
    ["4", "5", "6", ""],
    ["1", "2", "3", "="],
    ["0", ".", "", ""],
  ];

  const handlePress = (btn: string) => {
    if (display === "Error") handleClear();

    if (btn === "C") {
      handleClear();
    } else if (["+", "-", "*", "/"].includes(btn)) {
      processOperation(display, btn as Operator);
    } else if (btn === "=") {
      handleEqual();
    } else {
      handleNumber(btn);
    }
  };

  const getButtonStyle = (btn: string) => {
    if (btn === "C") return styles.btnClear;
    if (btn === "=") return styles.btnEqual;
    if (["+", "-", "*", "/"].includes(btn)) return styles.btnOperator;
    return styles.btnNumber;
  };

  return (
    <SafeAreaView
      style={styles.container}
      edges={["top", "bottom", "left", "right"]}
    >
      <StatusBar barStyle="light-content" />

      <View style={styles.displayContainer}>
        <Text style={styles.displayText} numberOfLines={1} adjustsFontSizeToFit>
          {display}
        </Text>
      </View>

      {buttonRows.map((row, rowIndex) => (
        <View key={rowIndex} style={styles.row}>
          {row.map((btn, colIndex) => (
            <TouchableOpacity
              key={`${rowIndex}-${colIndex}`}
              style={[
                styles.button,
                getButtonStyle(btn),
                btn === "" && { opacity: 0 },
              ]}
              onPress={() => btn !== "" && handlePress(btn)}
              disabled={btn === ""}
              activeOpacity={0.7}
            >
              <Text
                style={[
                  styles.btnText,
                  getButtonStyle(btn) === styles.btnOperator &&
                    styles.textWhite,
                ]}
              >
                {btn === "*" ? "×" : btn === "/" ? "÷" : btn}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      ))}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#1c1c1c",
  },
  displayContainer: {
    flex: 0.3,
    justifyContent: "flex-end",
    alignItems: "flex-end",
    padding: 20,
  },
  displayText: {
    color: "#fff",
    fontSize: 60,
    fontWeight: "300",
    textAlign: "right",
  },
  row: {
    flex: 1,
    flexDirection: "row",
    marginHorizontal: 10,
    marginBottom: 12,
  },
  button: {
    flex: 1,
    marginHorizontal: 5,
    borderRadius: 50,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#333",
  },
  btnNumber: { backgroundColor: "#505050" },
  btnOperator: { backgroundColor: "#ff9f0a" },
  btnClear: { backgroundColor: "#a5a5a5" },
  btnEqual: { backgroundColor: "#ff9f0a" },
  btnText: { fontSize: 28, fontWeight: "500", color: "#fff" },
  textWhite: { color: "#fff" },
});