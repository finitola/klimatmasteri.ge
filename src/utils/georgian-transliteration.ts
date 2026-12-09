const georgianToLatin: Readonly<Record<string, string>> = {
	ა: 'a',
	ბ: 'b',
	გ: 'g',
	დ: 'd',
	ე: 'e',
	ვ: 'v',
	ზ: 'z',
	თ: 't',
	ი: 'i',
	კ: 'k',
	ლ: 'l',
	მ: 'm',
	ნ: 'n',
	ო: 'o',
	პ: 'p',
	ჟ: 'j',
	რ: 'r',
	ს: 's',
	ტ: 't',
	უ: 'u',
	ფ: 'f',
	ქ: 'q',
	ღ: 'g',
	ყ: 'y',
	შ: 'sh',
	ჩ: 'ch',
	ც: 'c',
	ძ: 'dz',
	წ: 'w',
	ჭ: 'ch',
	ხ: 'x',
	ჯ: 'j',
	ჰ: 'h',
}

export function transliterateGeorgian(value: string): string {
	const preoniSpelling = value.replaceAll('ფრეონ', 'freon')
	return Array.from(
		preoniSpelling,
		(character) => georgianToLatin[character] ?? character,
	)
		.join('')
		.toUpperCase()
}
