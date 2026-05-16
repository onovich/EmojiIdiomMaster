export function shuffleArray(items) {
  return [...items].sort(() => Math.random() - 0.5);
}

export function selectQuestions(questionBank, count) {
  return shuffleArray(questionBank).slice(0, count);
}

export function buildCharGrid(word, allChars, gridSize) {
  const targetChars = word.split('');
  const distractors = [];

  while (distractors.length < gridSize - targetChars.length) {
    const randomChar = allChars[Math.floor(Math.random() * allChars.length)];
    if (!targetChars.includes(randomChar) && !distractors.includes(randomChar)) {
      distractors.push(randomChar);
    }
  }

  return shuffleArray([...targetChars, ...distractors]).map((char, index) => ({
    id: index,
    char,
  }));
}

export function buildEmptySlots(size = 4) {
  return Array(size).fill(null);
}

export function resolveCurrentWord(inputSlots, charGrid) {
  return inputSlots.map((id) => charGrid[id].char).join('');
}

export function findHintPlacement(inputSlots, charGrid, targetWord) {
  const targetChars = targetWord.split('');

  for (let index = 0; index < targetChars.length; index += 1) {
    if (inputSlots[index] === null || charGrid[inputSlots[index]].char !== targetChars[index]) {
      const gridItem = charGrid.find(
        (item) => item.char === targetChars[index] && !inputSlots.includes(item.id)
      );

      return {
        slotIndex: index,
        charId: gridItem?.id,
      };
    }
  }

  return {
    slotIndex: -1,
    charId: undefined,
  };
}