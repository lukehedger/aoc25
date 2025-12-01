import input from "./input.txt";

let dial = 50;
let zeroCount = 0;

input
	.trim()
	.split("\n")
	.forEach((item) => {
		const direction = item.slice(0, 1);
		let turns = Number(item.slice(1));

		while (turns > 0) {
			switch (direction) {
				case "R":
					if (dial === 99) dial = 0;
					else dial = dial + 1;
					break;
				case "L":
					if (dial === 0) dial = 99;
					else dial = dial - 1;
					break;
			}

			// dial passed 0
			if (dial === 0 && turns > 1) zeroCount++;

			turns--;
		}

		// dial stops at 0
		if (dial === 0) zeroCount++;
	});

console.log("password:", zeroCount);
