import QuestionOption from "./QuestionOption";

interface ListQuestionProps {
	options: Array<String>;
	selectedOption: number | undefined;
	OnClick: (index: number) => void;
}
export default function ListQuestion({
	options,
	selectedOption,
	OnClick,
}: ListQuestionProps) {
	return (
		<ul className="grow grid overflow-y-scroll [scrollbar-gutter:stable] animate-slide-in transition-all">
			{options.map((q, i) => {
				const isSelected = selectedOption === i;
				return (
					<QuestionOption
						key={i}
						onClick={() => OnClick(i)}
						isSelected={isSelected}
						variant="default"
					>
						{q}
					</QuestionOption>
				);
			})}
		</ul>
	);
}
