/* Reusable quiz widget for all learning tracks.
 *
 * Usage in a lesson:
 *   <div class="quiz" data-quiz='[
 *     {"q":"Question text?","a":["opt A","opt B","opt C","opt D"],"correct":2}
 *   ]'></div>
 *   <script src="../../assets/quiz.js"></script>
 *
 * "correct" is the 0-based index of the right answer.
 * Answers are shuffled on render so position carries no clue.
 * Feedback is immediate and automatic (tight feedback loop for retrieval practice).
 *
 * PROGRESS IS SAVED. Each answer is persisted to localStorage, keyed by the page
 * path + a hash of the question text, so:
 *   - reloading the page restores every answer you gave (right/wrong, feedback),
 *   - a per-quiz scoreboard shows "answered X / N · Y correct",
 *   - a "Reset" link clears that quiz's saved answers.
 * Questions are keyed by their text (not their shuffled position), so saved state
 * stays valid even though options are reshuffled on each render.
 */
(function () {
  var STORE_PREFIX = "learning-quiz:";

  function pageKey() {
    // Stable per-lesson key, independent of host/port (works under Live Server on
    // any port, file://, or a static host). We strip everything up to and including
    // a known track folder so the key is the same no matter where the site is served.
    var path = decodeURIComponent(location.pathname || "");
    var tracks = ["/micro-frontends/", "/gcp-ace/"];
    for (var i = 0; i < tracks.length; i++) {
      var idx = path.indexOf(tracks[i]);
      if (idx !== -1) return path.slice(idx); // e.g. "/micro-frontends/lessons/0001-....html"
    }
    // Fallback: just the filename, so at least the lesson name is stable.
    return path.slice(path.lastIndexOf("/"));
  }

  // Small stable string hash (djb2) → base36, for a compact question id.
  function hash(str) {
    var h = 5381;
    for (var i = 0; i < str.length; i++) {
      h = ((h << 5) + h + str.charCodeAt(i)) | 0;
    }
    return (h >>> 0).toString(36);
  }

  function storageKey(quizId, qText) {
    return STORE_PREFIX + pageKey() + "::" + quizId + "::" + hash(qText);
  }

  function load(key) {
    try { return JSON.parse(localStorage.getItem(key)); }
    catch (e) { return null; }
  }
  function save(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) {}
  }

  function shuffle(arr) {
    for (var i = arr.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = arr[i]; arr[i] = arr[j]; arr[j] = t;
    }
    return arr;
  }

  function buildQuestion(item, index, quizId, onChange) {
    var wrap = document.createElement("div");
    wrap.className = "quiz-q";

    var q = document.createElement("p");
    q.className = "quiz-prompt";
    q.innerHTML = "<strong>Q" + (index + 1) + ".</strong> " + item.q;
    wrap.appendChild(q);

    var correctText = item.a[item.correct];
    var key = storageKey(quizId, item.q);
    var opts = shuffle(item.a.slice());

    var list = document.createElement("div");
    list.className = "quiz-opts";

    function lock(chosenText) {
      wrap.dataset.answered = "1";
      var isCorrect = chosenText === correctText;
      Array.prototype.forEach.call(list.children, function (b) {
        b.disabled = true;
        if (b.textContent === correctText) b.classList.add("right");
        if (b.textContent === chosenText && !isCorrect) b.classList.add("wrong");
      });
      var fb = document.createElement("p");
      fb.className = "quiz-fb " + (isCorrect ? "ok" : "no");
      fb.textContent = isCorrect
        ? "Correct."
        : 'Not quite. The answer is: "' + correctText + '".';
      wrap.appendChild(fb);
      return isCorrect;
    }

    opts.forEach(function (text) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "quiz-opt";
      btn.textContent = text;
      btn.addEventListener("click", function () {
        if (wrap.dataset.answered) return;
        var isCorrect = lock(text);
        save(key, { chosen: text, correct: isCorrect, at: Date.now() });
        onChange();
      });
      list.appendChild(btn);
    });

    wrap.appendChild(list);

    // Restore a previously saved answer, if any.
    var saved = load(key);
    var restored = null;
    if (saved && typeof saved.chosen === "string") {
      restored = lock(saved.chosen);
    }

    return { el: wrap, key: key, restored: restored };
  }

  document.querySelectorAll(".quiz").forEach(function (root, quizIdx) {
    var items;
    try {
      items = JSON.parse(root.getAttribute("data-quiz"));
    } catch (e) {
      root.textContent = "Quiz failed to load.";
      return;
    }
    var quizId = "q" + quizIdx;

    var heading = document.createElement("h3");
    heading.textContent = "Check yourself";
    root.appendChild(heading);

    var hint = document.createElement("p");
    hint.className = "quiz-hint";
    hint.textContent = "Answer from memory before you look back at the lesson. Your progress is saved.";
    root.appendChild(hint);

    // Scoreboard
    var score = document.createElement("div");
    score.className = "quiz-score";
    var scoreText = document.createElement("span");
    score.appendChild(scoreText);
    var reset = document.createElement("button");
    reset.type = "button";
    reset.className = "quiz-reset";
    reset.textContent = "Reset";
    score.appendChild(reset);
    root.appendChild(score);

    var questions = [];
    function refreshScore() {
      var answered = 0, correct = 0;
      questions.forEach(function (q) {
        var s = load(q.key);
        if (s) { answered++; if (s.correct) correct++; }
      });
      scoreText.textContent =
        "Answered " + answered + " / " + items.length + " · " + correct + " correct";
      reset.style.display = answered > 0 ? "" : "none";
    }

    items.forEach(function (item, i) {
      var built = buildQuestion(item, i, quizId, refreshScore);
      questions.push(built);
      root.appendChild(built.el);
    });

    reset.addEventListener("click", function () {
      questions.forEach(function (q) {
        try { localStorage.removeItem(q.key); } catch (e) {}
      });
      // Re-render this quiz from scratch so questions are answerable again.
      location.reload();
    });

    refreshScore();
  });
})();
