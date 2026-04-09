type Question = {
	question: string;
	options: String[];
	answer: number;
};

export const QUESTIONS: Array<Question> = [
	{
		question: "Gunung tertinggi di dunia adalah...",
		options: [
			"Gunung Kilimanjaro",
			"Gunung Everest",
			"Gunung Fuji",
			"Gunung Merapi",
		],
		answer: 1,
	},
	{
		question: "Siapa penemu lampu pijar?",
		options: [
			"Albert Einstein",
			"Nikola Tesla",
			"Thomas Alva Edison",
			"Alexander Graham Bell",
		],
		answer: 2,
	},
	{
		question: "Ibu kota negara Jepang adalah...",
		options: ["Seoul", "Kyoto", "Osaka", "Tokyo"],
		answer: 3,
	},
	{
		question: "Vitamin apa yang banyak terkandung dalam buah jeruk?",
		options: ["Vitamin A", "Vitamin B", "Vitamin C", "Vitamin D"],
		answer: 2,
	},
	{
		question: "Apa nama mata uang yang digunakan di negara Inggris?",
		options: ["Euro", "Dollar", "Poundsterling", "Yen"],
		answer: 2,
	},
	{
		question: "Mamalia laut yang dikenal sangat cerdas adalah...",
		options: ["Hiu", "Lumba-lumba", "Pari", "Kura-kura"],
		answer: 1,
	},
	{
		question: "Negara manakah yang memiliki julukan 'Negeri Gajah Putih'?",
		options: ["Vietnam", "Thailand", "Laos", "Kamboja"],
		answer: 1,
	},
	{
		question: "Siapa penulis novel detektif terkenal 'Sherlock Holmes'?",
		options: [
			"Agatha Christie",
			"J.K. Rowling",
			"Sir Arthur Conan Doyle",
			"Charles Dickens",
		],
		answer: 2,
	},
	{
		question: "Apa nama samudera terluas di dunia?",
		options: [
			"Samudera Atlantik",
			"Samudera Hindia",
			"Samudera Pasifik",
			"Samudera Arktik",
		],
		answer: 2,
	},
	{
		question: "Proses perubahan benda gas menjadi cair disebut...",
		options: ["Menguap", "Membeku", "Menyublim", "Mengembun"],
		answer: 3,
	},
];
