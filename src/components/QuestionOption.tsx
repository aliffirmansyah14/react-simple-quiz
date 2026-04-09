import clsx from "clsx";

interface QuestionOptionProps {
	variant: "default" | "incorrect" | "correct";
	children: React.ReactNode;
	onClick?: () => void;
	isSelected?: boolean;
}

const style: Record<QuestionOptionProps["variant"], string> = {
	incorrect: "bg-red-300/90 border-red-800 text-red-800 font-medium",
	correct: "bg-green-200 border-green-700 text-green-700",
	default: "bg-gray-700 hover:bg-gray-700/70",
};

export default function QuestionOption({
	children,
	variant,
	isSelected,
	onClick,
}: QuestionOptionProps) {
	return (
		<li
			onClick={onClick}
			className={clsx(
				`${style[variant]} transition-colors h-fit  border-2 px-4 py-3 rounded-md cursor-pointer capitalize max-md:text-xs text-sm`,
				{
					"border-blue-400 text-blue-400 hover:bg-blue-400/40 font-medium":
						isSelected,
					"hover:bg-gray-700/70 border-transparent":
						isSelected !== undefined && !isSelected,
				},
			)}
		>
			{children}
		</li>
	);
}
