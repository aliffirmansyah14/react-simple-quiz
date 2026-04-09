import { QUESTIONS } from "../data/question";
import QuestionOption from "./QuestionOption";

interface ListAnswerdProps {
	answers: Array<number>;
}

export default function ListAnswerd({ answers }: ListAnswerdProps) {
	return (
		<ul className="grow grid gap-1 overflow-y-scroll [scrollbar-gutter:stable]">
			{answers.map((answer, i) => {
				const isCorrect = QUESTIONS[i].answer === answer;

				return (
					<QuestionOption key={i} variant={isCorrect ? "correct" : "incorrect"}>
						{QUESTIONS[i].options[answer]}
						{!isCorrect && (
							<>
								<span className="mx-1">:</span>
								<span className="text-red-900">
									Answer is {QUESTIONS[i].options[QUESTIONS[i].answer]}
								</span>
							</>
						)}
					</QuestionOption>
				);
			})}
		</ul>
	);
}
