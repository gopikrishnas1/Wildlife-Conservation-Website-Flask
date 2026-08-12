document.addEventListener("DOMContentLoaded", () => {
  // Phase 1: game setup and state.
  const gridSize = 10;
  const words = ["TIGER", "RHINO", "EAGLE", "MYNA", "TARSIUS", "MACAQUE"];

  let grid = [];
  let selectedCells = [];
  let foundWords = new Set();
  let isMouseDown = false;

  const wordGrid = document.getElementById("word-grid");
  const wordList = document.getElementById("words");
  const newGameButton = document.getElementById("new-game");
  const message = document.getElementById("message");

  if (!wordGrid || !wordList || !newGameButton || !message) {
    return;
  }

  // Phase 2: reset and start a new board.
  function initializeGame() {
    grid = Array.from({ length: gridSize }, () => Array(gridSize).fill(""));
    foundWords = new Set();
    selectedCells = [];
    message.textContent = "";
    message.classList.remove("show");

    placeWords();
    fillRandomLetters();
    renderGrid();
    renderWordList();
  }

  function placeWords() {
    // Place each target word in a valid direction.
    words.forEach((word) => {
      let placed = false;

      while (!placed) {
        const directions = [[0, 1], [1, 0], [1, 1]];
        const direction = directions[Math.floor(Math.random() * directions.length)];
        const row = Math.floor(Math.random() * gridSize);
        const col = Math.floor(Math.random() * gridSize);

        if (canPlaceWord(word, row, col, direction)) {
          for (let index = 0; index < word.length; index += 1) {
            const nextRow = row + index * direction[0];
            const nextCol = col + index * direction[1];
            grid[nextRow][nextCol] = word[index];
          }
          placed = true;
        }
      }
    });
  }

  function canPlaceWord(word, row, col, direction) {
    // Validate boundaries and existing letters.
    const dr = direction[0];
    const dc = direction[1];

    for (let index = 0; index < word.length; index += 1) {
      const nextRow = row + dr * index;
      const nextCol = col + dc * index;
      if (nextRow >= gridSize || nextCol >= gridSize) {
        return false;
      }
      if (grid[nextRow][nextCol] && grid[nextRow][nextCol] !== word[index]) {
        return false;
      }
    }

    return true;
  }

  function fillRandomLetters() {
    // Fill remaining empty cells with random letters.
    for (let row = 0; row < gridSize; row += 1) {
      for (let col = 0; col < gridSize; col += 1) {
        if (!grid[row][col]) {
          grid[row][col] = String.fromCharCode(65 + Math.floor(Math.random() * 26));
        }
      }
    }
  }

  function renderGrid() {
    // Phase 3: paint the board and bind events.
    wordGrid.innerHTML = "";

    for (let row = 0; row < gridSize; row += 1) {
      for (let col = 0; col < gridSize; col += 1) {
        const cell = document.createElement("div");
        cell.className = "cell";
        cell.dataset.row = String(row);
        cell.dataset.col = String(col);
        cell.textContent = grid[row][col];

        cell.addEventListener("mousedown", onMouseDown);
        cell.addEventListener("mouseenter", onMouseEnter);
        cell.addEventListener("mouseup", onMouseUp);

        wordGrid.appendChild(cell);
      }
    }
  }

  function renderWordList() {
    wordList.innerHTML = words.map((word) => `<li data-word="${word}">${word}</li>`).join("");
  }

  // Phase 4: handle user selection flow.
  function onMouseDown(event) {
    clearSelection();
    isMouseDown = true;
    selectCell(event.target);
  }

  function onMouseEnter(event) {
    if (isMouseDown) {
      selectCell(event.target);
    }
  }

  function onMouseUp() {
    isMouseDown = false;
    checkSelection();
  }

  function selectCell(cell) {
    if (!cell.classList.contains("cell")) {
      return;
    }

    if (cell.classList.contains("found") || cell.classList.contains("selected")) {
      return;
    }

    cell.classList.add("selected");
    selectedCells.push(cell);
  }

  function clearSelection() {
    selectedCells.forEach((cell) => cell.classList.remove("selected"));
    selectedCells = [];
  }

  function checkSelection() {
    // Check selected letters in both directions.
    const selectedWord = selectedCells.map((cell) => cell.textContent).join("");
    const reversedWord = selectedWord.split("").reverse().join("");

    if (words.includes(selectedWord) && !foundWords.has(selectedWord)) {
      markWordFound(selectedWord);
    } else if (words.includes(reversedWord) && !foundWords.has(reversedWord)) {
      markWordFound(reversedWord);
    } else {
      clearSelection();
    }

    if (foundWords.size === words.length) {
      message.textContent = "Great job. You found every word.";
      message.classList.add("show");
      updatePoints();
    }
  }

  function markWordFound(word) {
    // Mark both grid and list item as found.
    selectedCells.forEach((cell) => {
      cell.classList.remove("selected");
      cell.classList.add("found");
    });

    const listItem = document.querySelector(`li[data-word="${word}"]`);
    if (listItem) {
      listItem.classList.add("found");
    }

    foundWords.add(word);
    selectedCells = [];
  }

  function updatePoints() {
    // Phase 5: sync points with backend.
    fetch("/update_points", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ points: 5 })
    })
      .then((response) => response.json())
      .then((data) => {
        if (data && data.success) {
          message.textContent = "Great job. You found every word and earned bonus points.";
        }
      })
      .catch(() => {
        // Keep game flow stable even if update fails.
      });
  }

  // Phase 6: boot game and bind global listeners.
  document.addEventListener("mouseup", () => {
    isMouseDown = false;
  });

  newGameButton.addEventListener("click", initializeGame);
  initializeGame();
});
