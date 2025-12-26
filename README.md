<h1 align="center">🎮 Tic Tac Toe – AI Powered Game</h1>

<p align="center">
A modern 3×3 Tic Tac Toe game built using <b>HTML, CSS, and JavaScript</b>, featuring a smart AI opponent with multiple difficulty levels.
</p>

<hr/>

<h2>📑 Table of Contents</h2>
<ul>
  <li><a href="#summary">Brief One Line Summary</a></li>
  <li><a href="#overview">Overview</a></li>
  <li><a href="#problem">Problem Statement</a></li>
  <li><a href="#dataset">Dataset</a></li>
  <li><a href="#tools">Tools and Technologies</a></li>
  <li><a href="#methods">Methods</a></li>
  <li><a href="#insights">Key Insights</a></li>
  <li><a href="#workflow">Workflow Diagram</a></li>
  <li><a href="#output">Dashboard / Model / Output</a></li>
  <li><a href="#run">How to Run this Project</a></li>
  <li><a href="#results">Results & Conclusion</a></li>
  <li><a href="#future">Future Work</a></li>
</ul>

<hr/>

<h2 id="summary">📌 Brief One Line Summary</h2>
<p>
A browser-based Tic Tac Toe game with Player vs Player and Player vs AI modes, featuring difficulty-based AI using the Minimax algorithm.
</p>

<hr/>

<h2 id="overview">📖 Overview</h2>
<p>
This project is a web-based implementation of the classic Tic Tac Toe game designed with a focus on clean UI, modular JavaScript architecture, 
and intelligent gameplay. The game allows users to play against another player or an AI opponent with adjustable difficulty levels.
The AI logic ensures progressive difficulty, making the game engaging for both beginners and experienced players.
</p>

<hr/>

<h2 id="problem">❓ Problem Statement</h2>
<p>
Many traditional Tic Tac Toe implementations lack intelligent opponents, proper difficulty scaling, and clean user interfaces.
The objective of this project is to build a responsive and interactive Tic Tac Toe game that incorporates an AI opponent capable of 
making strategic decisions based on the selected difficulty level while maintaining a smooth user experience.
</p>

<hr/>

<h2 id="dataset">📊 Dataset</h2>
<p>
This project does not use any external dataset. All game states are generated dynamically based on user inputs and AI decisions, 
represented internally using JavaScript arrays.
</p>

<hr/>

<h2 id="tools">🛠 Tools and Technologies</h2>
<ul>
  <li>HTML5 – Application structure</li>
  <li>CSS3 – Styling, layout, and responsiveness</li>
  <li>JavaScript (ES6 Modules) – Game logic and AI implementation</li>
  <li>Browser localStorage – Persistent scoreboard</li>
</ul>

<hr/>

<h2 id="methods">⚙️ Methods</h2>
<ul>
  <li>3×3 grid-based board representation using 2D arrays</li>
  <li>State-driven game logic using modular JavaScript files</li>
  <li>Minimax algorithm for AI decision-making</li>
  <li>Depth-limited Minimax to implement difficulty levels</li>
  <li>DOM manipulation for real-time UI updates</li>
</ul>

<hr/>

<h2 id="insights">💡 Key Insights</h2>
<ul>
  <li>Separating UI and game logic improves maintainability</li>
  <li>Minimax ensures optimal AI decisions on higher difficulty</li>
  <li>Limiting search depth provides a balanced difficulty curve</li>
  <li>Proper state validation prevents UI freeze and invalid moves</li>
</ul>

<hr/>

<h2 id="workflow">🔄 Workflow Diagram</h2>
<p>
The following diagram illustrates the complete workflow of the Tic Tac Toe AI game, from user setup to game completion:
</p>

<p align="center">
  <img src="images/tic_tac_toe_workflow.png" alt="Tic Tac Toe Workflow Diagram" width="700"/>
</p>

<hr/>

<h2 id="output">📊 Dashboard / Model / Output</h2>
<p>
The final output of the project is an interactive game interface that includes:
</p>
<ul>
  <li>3×3 Tic Tac Toe game board</li>
  <li>Real-time score tracking</li>
  <li>Move history panel</li>
  <li>Winning line highlight</li>
  <li>Status messages for win or draw</li>
</ul>

<hr/>

<h2 id="run">▶️ How to Run this Project</h2>
<ol>
  <li>Clone the repository</li>
</ol>

<pre>
git clone https://github.com/vijju801/tic-tac-toe-ai.git
</pre>

<ol start="2">
  <li>Navigate to the project folder</li>
  <li>Open <code>index.html</code> in any modern web browser</li>
</ol>

<p>
No additional installations or dependencies are required.
</p>

<hr/>

<h2 id="results">📈 Results & Conclusion</h2>
<p>
The project successfully demonstrates how classical games can be enhanced using Artificial Intelligence.
The AI difficulty levels provide a clear progression in challenge, with the Hard level being unbeatable.
The modular design ensures the project is scalable, readable, and suitable for real-world applications.
</p>

<hr/>

<h2 id="future">🚀 Future Work</h2>
<ul>
  <li>Add undo and replay functionality</li>
  <li>Introduce sound effects and animations</li>
  <li>Allow player name customization</li>
  <li>Extend AI using reinforcement learning</li>
  <li>Deploy as a Progressive Web App (PWA)</li>
</ul>

<hr/>

<p align="center">
<b>Developed using HTML, CSS, and JavaScript</b>
</p>
