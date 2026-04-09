import { useCallback, useState } from "react";
import { QUESTIONS } from "./data/question";
import Header from "./components/Header";
import ListQuestion from "./components/ListQuestion";
import ListAnswerd from "./components/ListAnswerd";

function App() {
	const [selected, setSelected] = useState<Array<number>>([]);
	const [currentQuestion, setCurrentQuestion] = useState<number>(0);
	const [score, setScore] = useState<number>(0);

	const handleClickOption = (index: number) => {
		const prevSelected = selected.slice(0);
		// return jika klik yang sudah dijawab
		if (
			prevSelected[currentQuestion] &&
			prevSelected[prevSelected.length - 1] === index
		) {
			return;
		}
		if (prevSelected.length === currentQuestion + 1) {
			prevSelected.pop();
		}
		setSelected([...prevSelected, index]);
	};

	const nextQuestion = () => {
		console.log(currentQuestion);
		if (selected[currentQuestion] !== undefined) {
			setCurrentQuestion(prev => prev + 1);
		}
		if (currentQuestion + 1 === QUESTIONS.length) {
			calculateScore();
		}
	};

	const calculateScore = useCallback(() => {
		const finalScore = QUESTIONS.reduce((acc, q, i) => {
			return q.answer === selected[i] ? acc + 1 : acc;
		}, 0);
		setScore(finalScore);
	}, [selected]);

	const handleReset = useCallback(() => {
		setCurrentQuestion(0);
		setScore(0);
		setSelected([]);
	}, []);

	return (
		<main className="bg-gray-900 h-dvh w-full overflow-hidden flex justify-center items-center">
			<div className="w-[clamp(300px,90vw,500px)] h-120 bg-gray-800 px-8 pt-6 pb-10 rounded-md grid grid-rows-[1fr_10px_3fr] shadow-2xl">
				<Header
					number={currentQuestion + 1}
					question={
						QUESTIONS[currentQuestion]?.question ||
						`Score anda ${score}/${QUESTIONS.length}`
					}
					isFinish={currentQuestion === QUESTIONS.length}
				/>
				<div></div>
				<div className="flex flex-col space-y-4 overflow-hidden ">
					{currentQuestion < QUESTIONS.length ? (
						<>
							<ListQuestion
								key={currentQuestion}
								options={QUESTIONS[currentQuestion].options}
								selectedOption={selected[currentQuestion]}
								OnClick={handleClickOption}
							/>
							<button
								onClick={nextQuestion}
								disabled={selected[currentQuestion] === undefined}
								className="px-4 py-3 rounded-sm bg-gray-900 text-sm font-medium transition-all hover:bg-gray-900/70 disabled:bg-gray-900/50 disabled:cursor-not-allowed disabled:opacity-50 enabled:active:translate-y-0.5"
							>
								Next question
							</button>
						</>
					) : (
						<>
							<ListAnswerd answers={selected} />
							<button
								onClick={handleReset}
								className="px-4 py-3 rounded-sm bg-gray-900 text-sm font-medium transition-all hover:bg-gray-900/70 disabled:bg-gray-900/50 disabled:cursor-not-allowed disabled:opacity-50 enabled:active:translate-y-0.5"
							>
								Reset
							</button>
						</>
					)}
				</div>
			</div>
		</main>
	);
}

export default App;
