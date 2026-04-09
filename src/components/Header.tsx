interface HeaderProps {
	number: number;
	question: string;
	isFinish: boolean;
}
export default function Header({ number, isFinish, question }: HeaderProps) {
	return (
		<div className="space-y-1 overflow-hidden">
			<h1 className="max-md:text-xl text-2xl font-semibold">Simple Quiz App</h1>
			{!isFinish ? (
				<p className="max-md:text-sm text-lg tracking-wide">
					{number}. {question}
				</p>
			) : (
				<p className="text-lg tracking-wide">{question}</p>
			)}
		</div>
	);
}
