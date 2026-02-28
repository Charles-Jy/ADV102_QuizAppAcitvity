import { useRouter } from "expo-router";
import { useState } from "react";
import {
    ScrollView,
    StyleSheet,
    Switch,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
import { Question, useQuestions } from "../QuestionContext";
import { useTimer } from "../TimerContext";

export default function Index() {
  const router = useRouter();
  const { timerEnabled, setTimerEnabled } = useTimer();
  const { customQuestions, addQuestion, removeQuestion } = useQuestions();
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState<Partial<Question>>({
    type: "multiple",
    choices: { A: "", B: "", C: "", D: "" } as any,
  });

  const handleAddQuestion = () => {
    if (
      !formData.question ||
      !formData.choices?.A ||
      !formData.choices?.B ||
      !formData.answer
    ) {
      alert("Please fill in all required fields");
      return;
    }

    const newQuestion: Question = {
      id: Date.now(),
      type: (formData.type || "multiple") as
        | "multiple"
        | "truefalse"
        | "checkbox",
      question: formData.question,
      choices: formData.choices as {
        A: string;
        B: string;
        C?: string;
        D?: string;
      },
      answer: formData.answer,
    };

    addQuestion(newQuestion);
    setFormData({ type: "multiple", choices: { A: "", B: "", C: "", D: "" } });
    setShowForm(false);
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <Text style={styles.title}>Settings</Text>

      <View style={styles.settingRow}>
        <Text style={styles.settingLabel}>Enable Timer</Text>
        <Switch value={timerEnabled} onValueChange={setTimerEnabled} />
      </View>

      <TouchableOpacity
        onPress={() => setShowForm(!showForm)}
        style={[styles.button, styles.addButton]}
        activeOpacity={0.7}
      >
        <Text style={styles.buttonTextWhite}>
          {showForm ? "Close" : "Add Question"}
        </Text>
      </TouchableOpacity>

      {showForm && (
        <View style={styles.formContainer}>
          <Text style={styles.label}>Question</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter question"
            value={formData.question || ""}
            onChangeText={(text) =>
              setFormData({ ...formData, question: text })
            }
            placeholderTextColor="#999"
          />

          <Text style={styles.label}>Choices</Text>
          {["A", "B", "C", "D"].map((choice) => (
            <View key={choice}>
              <TextInput
                style={styles.input}
                placeholder={`Choice ${choice}`}
                value={
                  formData.choices?.[choice as keyof typeof formData.choices] ||
                  ""
                }
                onChangeText={(text) =>
                  setFormData({
                    ...formData,
                    choices: {
                      ...formData.choices,
                      [choice]: text,
                    } as any,
                  })
                }
                placeholderTextColor="#999"
              />
            </View>
          ))}

          <Text style={styles.label}>Answer</Text>
          <View style={styles.answerButtons}>
            {["A", "B", "C", "D"].map((choice) => (
              <TouchableOpacity
                key={choice}
                onPress={() => setFormData({ ...formData, answer: choice })}
                style={[
                  styles.answerButton,
                  formData.answer === choice && styles.answerButtonActive,
                ]}
              >
                <Text
                  style={[
                    styles.answerButtonText,
                    formData.answer === choice && styles.answerButtonTextActive,
                  ]}
                >
                  {choice}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <TouchableOpacity
            onPress={handleAddQuestion}
            style={[styles.button, styles.submitButton]}
          >
            <Text style={styles.buttonText}>Save</Text>
          </TouchableOpacity>
        </View>
      )}

      {customQuestions.length > 0 && (
        <View style={styles.questionsSection}>
          <Text style={styles.sectionTitle}>
            Custom ({customQuestions.length})
          </Text>
          {customQuestions.map((q) => (
            <View key={q.id} style={styles.questionItem}>
              <View style={{ flex: 1 }}>
                <Text style={styles.questionItemText}>{q.question}</Text>
              </View>
              <TouchableOpacity onPress={() => removeQuestion(q.id)}>
                <Text style={styles.deleteButton}>Delete</Text>
              </TouchableOpacity>
            </View>
          ))}
        </View>
      )}

      <TouchableOpacity
        onPress={() => router.push("/dashboard")}
        style={styles.button}
        activeOpacity={0.7}
      >
        <Text style={styles.buttonText}>Preview Quiz</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#cdd3f5",
    padding: 20,
  },
  title: {
    fontSize: 55,
    fontWeight: "bold",
    marginBottom: 20,
    color: "#007BFF",
    fontFamily: "Montserrat-Regular",
    textAlign: "center",
  },
  button: {
    backgroundColor: "#eaf5ff",
    paddingHorizontal: 40,
    paddingVertical: 10,
    borderRadius: 50,
    justifyContent: "center",
    alignItems: "center",
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
    marginVertical: 10,
  },
  addButton: {
    backgroundColor: "#007BFF",
  },
  buttonText: {
    color: "#007BFF",
    fontSize: 20,
    fontFamily: "Montserrat-Regular",
  },
  buttonTextWhite: {
    color: "#ffffff",
    fontSize: 18,
    fontFamily: "Montserrat-Regular",
  },
  settingRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
  },
  settingLabel: {
    fontSize: 18,
    color: "#007BFF",
    fontFamily: "Montserrat-Regular",
    marginRight: 10,
  },
  formContainer: {
    backgroundColor: "#007BFF",
    padding: 15,
    borderRadius: 10,
    marginBottom: 20,
  },
  questionsSection: {
    marginVertical: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#007BFF",
    marginBottom: 10,
    fontFamily: "Montserrat-Regular",
  },
  questionItem: {
    backgroundColor: "#007BFF",
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    flexDirection: "row",
    alignItems: "center",
  },
  questionItemText: {
    color: "#ffffff",
    fontSize: 14,
    fontFamily: "Montserrat-Regular",
  },
  deleteButton: {
    color: "#eaf5ff",
    fontSize: 12,
    fontFamily: "Montserrat-Regular",
    marginLeft: 10,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: "#ffffff",
    marginTop: 10,
    marginBottom: 5,
    fontFamily: "Montserrat-Regular",
  },
  input: {
    backgroundColor: "#ffffff",
    borderRadius: 8,
    padding: 10,
    fontSize: 14,
    borderWidth: 1,
    borderColor: "#cdd3f5",
    marginBottom: 8,
    color: "#000",
    fontFamily: "Montserrat-Regular",
  },
  typeButtons: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
    gap: 5,
  },
  typeButton: {
    backgroundColor: "#ffffff",
    borderWidth: 1,
    borderColor: "#cdd3f5",
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 6,
    flex: 1,
    alignItems: "center",
  },
  typeButtonActive: {
    backgroundColor: "#cdd3f5",
    borderColor: "#ffffff",
  },
  typeButtonText: {
    color: "#007BFF",
    fontSize: 11,
    fontFamily: "Montserrat-Regular",
  },
  typeButtonTextActive: {
    color: "#007BFF",
    fontWeight: "600",
  },
  answerButtons: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 10,
    marginBottom: 15,
  },
  answerButton: {
    backgroundColor: "#ffffff",
    borderWidth: 1,
    borderColor: "#cdd3f5",
    borderRadius: 6,
    paddingHorizontal: 12,
    paddingVertical: 8,
    minWidth: 45,
    alignItems: "center",
  },
  answerButtonActive: {
    backgroundColor: "#cdd3f5",
  },
  answerButtonText: {
    color: "#007BFF",
    fontSize: 12,
    fontWeight: "600",
    fontFamily: "Montserrat-Regular",
  },
  answerButtonTextActive: {
    color: "#007BFF",
  },
  submitButton: {
    backgroundColor: "#ffffff",
    marginTop: 10,
  },
});
