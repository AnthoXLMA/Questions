import { useState, useEffect } from "react";
import WelcomePage from "./components/WelcomePage";
import GoalTiming from "./components/GoalTiming";
import AlertSettings from "./components/AlertSettings";
import LifestyleQuestions from "./components/LifestyleQuestions";
import BeforeStart from "./components/BeforeStart";
import { useLifestyleStore } from "./store/useLifestyleStore";
import DailyQuestion from "./components/DailyQuestion";
import CategoryMenu from "./components/CategoryMenu";


function App() {
  const { selectLifestyle } = useLifestyleStore();
  const [step, setStep] = useState("welcome");

  useEffect(() => {
    const savedGoal = localStorage.getItem("userGoal");
    const savedTiming = localStorage.getItem("goalTiming");
    const alertsStarted = localStorage.getItem("alertsStarted");

    if (!savedGoal) {
      setStep("welcome");
    } else if (savedGoal && !savedTiming) {
      setStep("timing");
    } else if (savedTiming && !alertsStarted) {
      setStep("alerts");
    } else {
      setStep("beforeStart");
    }

    if (savedGoal) {
      const lower = savedGoal.toLowerCase();
      if (lower.includes("invest")) selectLifestyle("investisseur");
      else if (lower.includes("social")) selectLifestyle("soc");
      else if (lower.includes("amour")) selectLifestyle("fam");
      else selectLifestyle("bienetre");
    }
  }, []);

  const handleGoalAnswer = (answer) => {
    if (!answer) return;
    localStorage.setItem("userGoal", answer);

    const lower = answer.toLowerCase();
    if (lower.includes("invest")) selectLifestyle("investisseur");
    else if (lower.includes("social")) selectLifestyle("soc");
    else if (lower.includes("amour")) selectLifestyle("fam");
    else selectLifestyle("bienetre");

    setStep("timing");
  };

  const handleTimingSelect = (timing) => {
    localStorage.setItem("goalTiming", timing);
    setStep("alerts");
  };

  const handleAlertsStart = () => {
    localStorage.setItem("alertsStarted", "true");
    setStep("beforeStart");
  };

  const handleStartQuestions = () => {
    setStep("questions");
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-100 via-sky-200 to-sky-300 flex items-center justify-center px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-md sm:max-w-xl md:max-w-2xl p-6 sm:p-12 bg-white rounded-3xl shadow-2xl border border-sky-200">
        {step === "welcome" && <WelcomePage onStart={handleGoalAnswer} setStep={setStep} />}
        {step === "timing" && <GoalTiming onSelect={handleTimingSelect} />}
        {step === "alerts" && <AlertSettings onNext={handleAlertsStart} />}
        {step === "beforeStart" && <BeforeStart onNext={handleStartQuestions} />}
        {step === "questions" && (
          <DailyQuestion
            // userLifestyle={localStorage.getItem("userGoal")}
            userGoal={localStorage.getItem("selectedCategory") || localStorage.getItem("userGoal")}
            onFinish={() => alert("Félicitations, tu as terminé les questions du jour !")}
          />
        )}
        {step === "categories" && <CategoryMenu setStep={setStep} />}
      </div>
    </div>
  );
}

export default App;
