import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useQuestions } from "../QuestionContext";
import { useTimer } from "../TimerContext";

export const questions = [
  {
    id: 1,
    type: "multiple",
    question: "What does CPU stand for?",
    choices: {
      A: "Central Process Unit",
      B: "Central Processing Unit",
      C: "Computer Personal Unit",
      D: "Central Program Utility",
    },
    answer: "B",
  },
  {
    id: 2,
    type: "multiple",
    question: "Which of the following is a programming language?",
    choices: {
      A: "HTML",
      B: "CSS",
      C: "Python",
      D: "HTTP",
    },
    answer: "C",
  },
  {
    id: 3,
    type: "multiple",
    question: "What symbol is used for comments in Python?",
    choices: {
      A: "//",
      B: "<!-- -->",
      C: "#",
      D: "/* */",
    },
    answer: "C",
  },
  {
    id: 4,
    type: "truefalse",
    question: "Boolean data type stores true or false values.",
    choices: {
      A: "True",
      B: "False",
    },
    answer: "A",
  },
  {
    id: 5,
    type: "multiple",
    question: "What is the result of 2 + 3 * 2?",
    choices: {
      A: "10",
      B: "7",
      C: "12",
      D: "8",
    },
    answer: "B",
  },
  {
    id: 6,
    type: "multiple",
    question: "Which keyword defines a function in Python?",
    choices: {
      A: "func",
      B: "function",
      C: "define",
      D: "def",
    },
    answer: "D",
  },
  {
    id: 7,
    type: "multiple",
    question: "What does OOP stand for?",
    choices: {
      A: "Object Oriented Programming",
      B: "Open Object Protocol",
      C: "Operational Object Process",
      D: "Ordered Output Program",
    },
    answer: "A",
  },
  {
    id: 8,
    type: "multiple",
    question: "Which loop is guaranteed to execute at least once?",
    choices: {
      A: "for",
      B: "while",
      C: "do-while",
      D: "foreach",
    },
    answer: "C",
  },
  {
    id: 9,
    type: "multiple",
    question: "Which symbol is used for equality comparison in most languages?",
    choices: {
      A: "=",
      B: "==",
      C: "===",
      D: "!=",
    },
    answer: "B",
  },
  {
    id: 10,
    type: "multiple",
    question: "What does IDE stand for?",
    choices: {
      A: "Integrated Development Environment",
      B: "Internal Design Engine",
      C: "Integrated Debug Editor",
      D: "Independent Development Environment",
    },
    answer: "A",
  },
  {
    id: 11,
    type: "checkbox",
    question: "Which data structures use FIFO and LIFO?",
    choices: {
      A: "Stack",
      B: "Queue",
      C: "Array",
      D: "Tree",
    },
    answer: ["B", "C"],
  },
  {
    id: 12,
    type: "multiple",
    question: "Which keyword is used to create a class in Python?",
    choices: {
      A: "object",
      B: "class",
      C: "struct",
      D: "define",
    },
    answer: "B",
  },
  {
    id: 13,
    type: "multiple",
    question: "Which operator is used for logical AND?",
    choices: {
      A: "&",
      B: "&&",
      C: "|",
      D: "!",
    },
    answer: "B",
  },
];

export default function Index() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const router = useRouter();
  const { customQuestions } = useQuestions();

  // Combine default questions with custom questions
  const allQuestions = [...questions, ...customQuestions];

  const [answers, setAnswers] = useState<{ [key: number]: string | string[] }>(
    {},
  );

  const [isFinished, setIsFinished] = useState(false);
  const currentQuestion = allQuestions[currentIndex];

  // timer config
  const QUESTION_TIME = 30; // seconds per question
  const { timerEnabled } = useTimer();
  const [timeLeft, setTimeLeft] = useState(QUESTION_TIME);

  const handleSelectAnswer = (option: string) => {
    if (
      currentQuestion.type === "multiple" ||
      currentQuestion.type === "truefalse"
    ) {
      setAnswers((prev) => ({ ...prev, [currentIndex]: option }));
    } else if (currentQuestion.type === "checkbox") {
      const prevAnswers = (answers[currentIndex] || []) as string[];
      if (prevAnswers.includes(option)) {
        setAnswers((prev) => ({
          ...prev,
          [currentIndex]: prevAnswers.filter((a) => a !== option),
        }));
      } else {
        setAnswers((prev) => ({
          ...prev,
          [currentIndex]: [...prevAnswers, option],
        }));
      }
    }
  };

  const handleNext = () => {
    if (
      !answers[currentIndex] ||
      (currentQuestion.type === "checkbox" &&
        (answers[currentIndex] as string[]).length === 0)
    )
      return;

    advanceQuestion();
  };

  const advanceQuestion = () => {
    if (currentIndex < allQuestions.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      setIsFinished(true);
    }
  };

  // countdown effect
  useEffect(() => {
    if (!timerEnabled || isFinished) {
      // reset timer when disabled or quiz finished
      setTimeLeft(QUESTION_TIME);
      return;
    }

    // start or restart countdown whenever question index changes or timer toggles
    setTimeLeft(QUESTION_TIME);
    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          advanceQuestion(); // force advance even without answer
          return QUESTION_TIME;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [currentIndex, timerEnabled, isFinished]);

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const calculateScore = () => {
    let score = 0;

    allQuestions.forEach((q, index) => {
      const userAnswer = answers[index];

      if (q.type === "multiple" || q.type === "truefalse") {
        // string comparison
        if (userAnswer === q.answer) score++;
      } else if (q.type === "checkbox") {
        // array comparison
        const correctAnswer = (q.answer as string[]).slice().sort().join(",");
        const userAnswerStr = ((userAnswer as string[]) || [])
          .slice()
          .sort()
          .join(",");
        if (userAnswerStr === correctAnswer) score++;
      }
    });

    return score;
  };

  if (isFinished) {
    return (
      <View style={[styles.container, styles.scorePadding]}>
        <Text style={styles.title}> Your Score</Text>
        <Text style={styles.score}>
          Score: {calculateScore()} / {allQuestions.length}
        </Text>
      </View>
    );
  }

  return (
    <View style={{ flex: 1 }}>
      <View style={styles.container2}>
        <Text style={styles.header}>Quiz App</Text>
        <TouchableOpacity
          style={styles.settingsButton}
          onPress={() => router.push("/settings")}
        >
          <Text style={styles.buttonText}>Settings</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.container}>
        {timerEnabled && !isFinished && (
          <View style={styles.timerRow}>
            <Text style={styles.timerText}>Time left: {timeLeft}s</Text>
          </View>
        )}
        <View style={styles.question}>
          <Text style={styles.questionTop}>Question</Text>
          <Text style={styles.questionText}>{currentQuestion.question}</Text>
          <Text style={styles.questionBott}> Type: {currentQuestion.type}</Text>
        </View>

        <View>
          {currentQuestion.choices.A && (
            <TouchableOpacity
              onPress={() => handleSelectAnswer("A")}
              style={[
                styles.choiceButton,
                (currentQuestion.type === "checkbox"
                  ? (answers[currentIndex] || []).includes("A")
                  : answers[currentIndex] === "A") && styles.selectedChoice,
              ]}
            >
              <Text style={styles.choiceText}>
                <Text style={styles.choiceContainer}>A</Text>
                {currentQuestion.choices.A}
              </Text>
            </TouchableOpacity>
          )}
          {currentQuestion.choices.B && (
            <TouchableOpacity
              onPress={() => handleSelectAnswer("B")}
              style={[
                styles.choiceButton,
                (currentQuestion.type === "checkbox"
                  ? (answers[currentIndex] || []).includes("B")
                  : answers[currentIndex] === "B") && styles.selectedChoice,
              ]}
            >
              <Text style={styles.choiceText}>
                <Text style={styles.choiceContainer}>B</Text>
                {currentQuestion.choices.B}
              </Text>
            </TouchableOpacity>
          )}
          {currentQuestion.choices.C && (
            <TouchableOpacity
              onPress={() => handleSelectAnswer("C")}
              style={[
                styles.choiceButton,
                (currentQuestion.type === "checkbox"
                  ? (answers[currentIndex] || []).includes("C")
                  : answers[currentIndex] === "C") && styles.selectedChoice,
              ]}
            >
              <Text style={styles.choiceText}>
                <Text style={styles.choiceContainer}>C</Text>
                {currentQuestion.choices.C}
              </Text>
            </TouchableOpacity>
          )}
          {currentQuestion.choices.D && (
            <TouchableOpacity
              onPress={() => handleSelectAnswer("D")}
              style={[
                styles.choiceButton,
                (currentQuestion.type === "checkbox"
                  ? (answers[currentIndex] || []).includes("D")
                  : answers[currentIndex] === "D") && styles.selectedChoice,
              ]}
            >
              <Text style={styles.choiceText}>
                <Text style={styles.choiceContainer}>D</Text>
                {currentQuestion.choices.D}
              </Text>
            </TouchableOpacity>
          )}
        </View>

        <View style={{ flexDirection: "row", marginTop: 20 }}>
          <TouchableOpacity
            onPress={handlePrevious}
            disabled={currentIndex === 0}
            style={{ opacity: currentIndex === 0 ? 0.5 : 1 }}
          >
            <Text style={styles.navText}>Previous</Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => handleNext()}
            disabled={
              !answers[currentIndex] ||
              (currentQuestion.type === "checkbox" &&
                (answers[currentIndex] as string[]).length === 0)
            }
            style={{ marginLeft: 20, opacity: answers[currentIndex] ? 1 : 0.5 }}
          >
            <Text style={styles.navText}>
              {currentIndex === allQuestions.length - 1 ? "Finish" : "Next"}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#cdd3f5",
    flex: 11,
    alignItems: "center",
    justifyContent: "center",
  },
  container2: {
    backgroundColor: "#cdd3f5",
    flex: 1,
    padding: 9,
    flexDirection: "row",
  },
  header: {
    fontSize: 35,
    marginBottom: 80,
    fontFamily: "Montserrat-Regular",
    fontWeight: "bold",
    color: "#007BFF",
  },
  settingsButton: {
    paddingHorizontal: 37,
    paddingVertical: 5,
    backgroundColor: "#007BFF",
    borderRadius: 50,
    marginLeft: "auto",
    alignItems: "center",
    justifyContent: "center",
  },
  buttonText: {
    color: "#ffffff",
    fontSize: 18,
    fontFamily: "Montserrat-Regular",
  },
  question: {
    marginBottom: 20,
    marginTop: 20,
    padding: 40,
    borderRadius: 50,
    backgroundColor: "#007BFF",
    alignItems: "center",
    width: "80%",
  },
  score: {
    fontSize: 22,
    marginTop: 10,
    color: "#cdd3f5",
  },
  questionText: {
    fontSize: 25,
    textAlign: "center",
    color: "#ffffff",
    fontFamily: "Montserrat-Regular",
  },
  questionTop: {
    fontSize: 18,
    color: "#007BFF",
    fontFamily: "Montserrat-Regular",
    padding: 10,
    width: 200,
    borderRadius: 50,
    backgroundColor: "#eaf5ff",
    marginBottom: 10,
    marginTop: -15,
    textAlign: "center",
  },
  questionBott: {
    fontSize: 18,
    color: "#ffffff",
    fontFamily: "Montserrat-Regular",
  },
  choiceButton: {
    padding: 14,
    borderRadius: 60,
    backgroundColor: "#007BFF",
    marginBottom: 10,
    width: 370,
    alignItems: "flex-start",
  },
  choiceText: {
    fontSize: 18,
    color: "#ffffff",
    fontFamily: "Montserrat-Regular",
  },
  selectedChoice: {
    backgroundColor: "#6ebaf8",
  },
  navText: {
    fontSize: 18,
    paddingHorizontal: 37,
    paddingVertical: 10,
    backgroundColor: "#007BFF",
    borderRadius: 50,
    color: "#ffffff",
    fontFamily: "Montserrat-Regular",
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    marginBottom: 20,
    color: "#ffffff",
    fontFamily: "Montserrat-Regular",
  },
  scorePadding: {
    justifyContent: "center",
    alignItems: "center",
    padding: 50,
    backgroundColor: "#007BFF",
  },
  choiceContainer: {
    borderRadius: 50,
    backgroundColor: "#eaf5ff",
    color: "#007BFF",
    padding: 10,
    paddingHorizontal: 14,
    marginRight: 10,
    textAlign: "center",
    fontFamily: "Montserrat-Regular",
  },
  timerRow: {
    alignItems: "center",
    marginVertical: 10,
  },
  timerText: {
    fontSize: 20,
    color: "#007BFF",
    fontFamily: "Montserrat-Regular",
  },
});
