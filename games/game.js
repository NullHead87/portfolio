(function () {
  "use strict";
  var $ = function (s) {
    return document.querySelector(s);
  };
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var timers = [],
    intervals = [],
    barTimer = 0,
    locked = false;
  var S = {
    score: 50,
    notes: [],
    t0: 0,
  };
  function later(f, ms) {
    var id = setTimeout(f, ms);
    timers.push(id);
    return id;
  }
  function every(f, ms) {
    var id = setInterval(f, ms);
    intervals.push(id);
    return id;
  }
  function clearAll() {
    timers.forEach(clearTimeout);
    intervals.forEach(clearInterval);
    timers = [];
    intervals = [];
  }
  function buzz() {
    try {
      navigator.vibrate && navigator.vibrate(8);
    } catch (e) {}
  }
  function add(d, t) {
    S.score += d;
    S.notes.push({
      d: d,
      t: t,
    });
  }
  function clamp(v, a, b) {
    return Math.max(a, Math.min(b, v));
  }
  function shuffle(a) {
    a = a.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var x = a[i];
      a[i] = a[j];
      a[j] = x;
    }
    return a;
  }
  var SCREEN = {
    idle: "idle",
    g1: "grid",
    g2: "grid",
    g3: "grid",
    chat: "chat",
    button: "button",
    result: "result",
  };
  function show(stage, label) {
    document.body.dataset.stage = stage;
    document.querySelectorAll(".screen").forEach(function (el) {
      el.hidden = el.dataset.screen !== SCREEN[stage];
    });
    $("#step").textContent = label;
    $("#app").scrollTop = 0;
  }
  function startTimer(sec, onEnd) {
    var b = $("#bar");
    b.style.transition = "none";
    b.style.transform = "scaleX(1)";
    void b.offsetWidth;
    b.style.transition = "transform " + sec + "s linear";
    b.style.transform = "scaleX(0)";
    barTimer = later(onEnd, sec * 1000);
  }
  function stopTimer() {
    clearTimeout(barTimer);
    var b = $("#bar");
    var t = getComputedStyle(b).transform;
    b.style.transition = "none";
    b.style.transform = t;
  }
  /* ---------- grid rounds ---------- */
  var SCENE =
    '<svg viewBox="0 0 400 400" preserveAspectRatio="none" aria-hidden="true">' +
    '<rect width="400" height="400" fill="#bcd6ea"/><rect y="230" width="400" height="70" fill="#cfe0ea"/>' +
    '<g fill="#fff"><ellipse cx="62" cy="62" rx="30" ry="14"/><ellipse cx="92" cy="52" rx="30" ry="18"/><ellipse cx="124" cy="64" rx="28" ry="12"/><ellipse cx="330" cy="40" rx="34" ry="11"/></g>' +
    '<g fill="#8493a6"><rect x="0" y="170" width="52" height="120"/><rect x="100" y="140" width="70" height="150"/><rect x="290" y="190" width="110" height="100"/></g>' +
    '<g fill="#a0acbb"><rect x="52" y="210" width="48" height="80"/><rect x="170" y="200" width="60" height="90"/></g>' +
    '<g fill="#dfe8f0"><rect x="112" y="156" width="12" height="14"/><rect x="134" y="156" width="12" height="14"/><rect x="112" y="186" width="12" height="14"/><rect x="134" y="216" width="12" height="14"/><rect x="304" y="206" width="14" height="14"/><rect x="336" y="206" width="14" height="14"/><rect x="368" y="236" width="14" height="14"/><rect x="12" y="190" width="10" height="12"/></g>' +
    '<rect y="286" width="400" height="16" fill="#b7b0a4"/><rect y="302" width="400" height="98" fill="#474c55"/>' +
    '<g fill="#e9e3c8"><rect x="10" y="372" width="50" height="6"/><rect x="110" y="372" width="50" height="6"/><rect x="290" y="372" width="50" height="6"/></g>' +
    '<rect x="57" y="262" width="3" height="26" fill="#2b2f35"/><rect x="53" y="242" width="11" height="22" rx="2" fill="#2b2f35"/><circle cx="58.5" cy="247" r="2.2" fill="#3a2a2a"/><circle cx="58.5" cy="253" r="2.2" fill="#3b3520"/><circle cx="58.5" cy="259" r="2.2" fill="#35d07f"/>' +
    '<rect x="348" y="150" width="5" height="140" fill="#5a616b"/><circle cx="350.5" cy="146" r="20" fill="#d63a3a"/><rect x="338" y="142" width="25" height="8" fill="#fff"/>' +
    '<rect x="22" y="322" width="104" height="30" rx="8" fill="#d9a21b"/><rect x="42" y="306" width="58" height="22" rx="8" fill="#d9a21b"/><rect x="50" y="311" width="42" height="13" rx="3" fill="#cfe4f2"/><circle cx="46" cy="354" r="10" fill="#1d2025"/><circle cx="104" cy="354" r="10" fill="#1d2025"/>' +
    '<rect x="236" y="170" width="10" height="230" fill="#2b2f35"/><rect x="196" y="34" width="70" height="146" rx="12" fill="#22252a"/>' +
    '<circle cx="231" cy="64" r="19" fill="#ef4444"/><circle cx="231" cy="107" r="19" fill="#4b4220"/><circle cx="231" cy="150" r="19" fill="#1f4631"/>' +
    "</svg>";
  var CAT = {
    2: "core",
    6: "core",
    1: "sliver",
    5: "sliver",
    10: "pole",
    14: "pole",
    8: "tiny",
    7: "sign",
    11: "sign",
  };
  var ROUNDS = [
    {
      lead: "Select all squares with",
      what: "traffic lights",
      sub: "Press Verify when you are sure. Are you sure?",
      n: 4,
      time: 14,
      quip: "Hm. Acceptable.",
      judge: function (sel, secs) {
        var has = function (k) {
          return sel.some(function (i) {
            return (CAT[i] || "none") === k;
          });
        };
        var cores = sel.filter(function (i) {
          return CAT[i] === "core";
        }).length;
        if (!sel.length) add(-4, "Saw no traffic lights at all");
        else if (has("sign")) add(4, "Counted a road sign as a traffic light");
        else if (has("none")) add(4, "Saw a traffic light in a cloud");
        else if (has("sliver") || has("pole")) add(5, "Agonised over whether the pole counts");
        else if (has("tiny")) add(4, "Spotted the tiny one in the distance");
        else if (cores === 2) {
          if (secs < 4) add(-6, "Pixel-perfect traffic lights in " + secs.toFixed(1) + " s");
          else add(1, "Traffic lights: adequate");
        } else add(3, "Missed half a traffic light");
      },
    },
    {
      lead: "Select all squares you would",
      what: "plug into your laptop",
      sub: "Be honest. We can tell.",
      n: 3,
      time: 12,
      quip: "Your choices have been logged.",
      tiles: [
        ["🦆", "rubber duck", "duck"],
        ["🔌", "power plug", "plug"],
        ["💾", "floppy disk", "disk"],
        ["🍴", "fork", "fork"],
        ["🧲", "magnet", "magnet"],
        ["🥔", "potato", "potato"],
        ["🐍", "snake", "snake"],
        ["📎", "paperclip", "clip"],
        ["🧨", "firecracker", "boom"],
      ],
      judge: function (sel) {
        var has = function (k) {
          return sel.indexOf(k) >= 0;
        };
        if (!sel.length) add(-5, "Plugged in nothing. Air-gapped behaviour.");
        else if (sel.length === 9) add(7, "Plugged in everything. Incident report filed.");
        else if (has("duck")) add(6, "Plugged in the duck. Of course.");
        else if (has("fork") || has("boom")) add(4, "Plugged in something that sparks");
        else if (has("potato")) add(4, "Plugged in the potato");
        else add(2, "Questionable peripherals");
      },
    },
    {
      lead: "Select all squares that",
      what: "contain you",
      sub: "The squares will not hold still. Neither do you.",
      n: 3,
      time: 12,
      quip: "That is not what I see. Continuing.",
      moving: true,
      tiles: [
        ["🪞", "mirror", "mirror", 5, "Recognised yourself in the mirror"],
        ["🤖", "robot", "robot", -12, "Identified yourself as the robot"],
        ["👤", "silhouette", "avatar", 2, "Settled for the default avatar"],
        ["this one", "the words this one", "this", 3, "Trusted a square that said this one"],
        ["", "empty square", "void", 4, "Chose the empty square"],
        ["🧠", "brain", "brain", 2, "Claimed to be mostly brain"],
        ["🐒", "monkey", "monkey", 6, "Identified as a monkey. Accurate."],
        ["📱", "phone", "phone", 5, "Admitted you are your phone"],
        ["☕", "coffee", "coffee", 5, "Is mostly coffee"],
      ],
      judge: function (sel) {
        var T = this.tiles,
          sum = 0,
          top = null;
        if (!sel.length) return add(2, "Refused to be found in a grid");
        if (sel.length === 9) return add(3, "Claimed to be every square");
        T.forEach(function (t) {
          if (sel.indexOf(t[2]) >= 0) {
            sum += t[3];
            if (!top || Math.abs(t[3]) > Math.abs(top[3])) top = t;
          }
        });
        add(clamp(sum, -12, 9), top[4]);
      },
    },
  ];
  var round = null,
    roundT = 0;
  function runGrid(i) {
    round = ROUNDS[i];
    locked = false;
    show("g" + (i + 1), "Check " + (i + 1) + " of 5");
    $("#pLead").textContent = round.lead;
    $("#pWhat").textContent = round.what;
    $("#pSub").textContent = round.sub;
    $("#quip").hidden = true;
    $("#count").textContent = "0 selected";
    var g = $("#grid");
    g.innerHTML = "";
    g.style.setProperty("--n", round.n);
    var defs = round.tiles ? shuffle(round.tiles) : null;
    for (var k = 0; k < round.n * round.n; k++) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "tile";
      b.setAttribute("aria-pressed", "false");
      var inner = document.createElement("span");
      inner.className = "in";
      if (defs) {
        var d = defs[k];
        b.dataset.k = d[2];
        b.setAttribute("aria-label", d[1]);
        b.style.order = k;
        var s = document.createElement("span");
        s.className = d[0].length > 3 ? "txt" : "emo";
        s.textContent = d[0];
        inner.appendChild(s);
      } else {
        b.dataset.k = k;
        b.setAttribute("aria-label", "Square " + (k + 1));
        b.style.setProperty("--c", k % 4);
        b.style.setProperty("--r", Math.floor(k / 4));
        inner.innerHTML = SCENE;
      }
      b.appendChild(inner);
      g.appendChild(b);
    }
    roundT = performance.now();
    startTimer(round.time, function () {
      verify(i);
    });
    $("#verify").onclick = function () {
      verify(i);
    };
    if (round.moving) every(swapTiles, 1500);
  }
  $("#grid").addEventListener("click", function (e) {
    var t = e.target.closest(".tile");
    if (!t || locked) return;
    t.setAttribute("aria-pressed", t.getAttribute("aria-pressed") === "true" ? "false" : "true");
    buzz();
    $("#count").textContent = document.querySelectorAll('.tile[aria-pressed="true"]').length + " selected";
  });
  function swapTiles() {
    if (locked) return;
    var ts = shuffle([].slice.call(document.querySelectorAll(".tile")));
    var a = ts[0],
      b = ts[1];
    a.classList.add("blip");
    b.classList.add("blip");
    later(
      function () {
        var o = a.style.order;
        a.style.order = b.style.order;
        b.style.order = o;
        a.classList.remove("blip");
        b.classList.remove("blip");
      },
      reduce ? 0 : 170,
    );
  }
  function verify(i) {
    if (locked) return;
    locked = true;
    stopTimer();
    intervals.forEach(clearInterval);
    intervals = [];
    var secs = (performance.now() - roundT) / 1000;
    var sel = [].map.call(document.querySelectorAll('.tile[aria-pressed="true"]'), function (t) {
      return round.tiles ? t.dataset.k : +t.dataset.k;
    });
    round.judge(sel, secs);
    var q = $("#quip");
    q.textContent = round.quip;
    q.hidden = false;
    later(function () {
      i < 2 ? runGrid(i + 1) : runChat(0);
    }, 1100);
  }
  /* ---------- interview ---------- */
  var QUESTIONS = [
    {
      tag: "Rain",
      q: "What does rain smell like?",
      a: [
        ["Petrichor", 2, "Correct word. Suspiciously correct."],
        ["Wet", 5, "Lazy. Human."],
        ["I have not been outside since 2019", 7, "Relatable. I mean: noted."],
        ["Rain has no API", -8, "Hello, colleague."],
      ],
    },
    {
      tag: "USB stick",
      q: "You find a USB stick in the car park. You:",
      a: [
        ["Plug it in", 6, "Every single time."],
        ["Hand it to IT", -3, "Nobody does that."],
        ["Plug it into a colleague's laptop", 8, "Devious. Human."],
        ["Eat it", 1, "Noted. Somewhere."],
      ],
    },
    {
      tag: "Tabs",
      q: "How many browser tabs do you have open?",
      a: [
        ["Three", -6, "Liar, or machine."],
        ["Forty-seven", 5, "Plausible."],
        ["I no longer look", 8, "Denial detected. Human."],
        ["Tabs are a social construct", 2, "Deflection. Partial credit."],
      ],
    },
    {
      tag: "Passwords",
      q: "When did you last change your password?",
      a: [
        ["Last week", -5, "Implausible."],
        ["After the breach", 5, "Reactive. Human."],
        ["Which breach?", 8, "There it is."],
        ["Password1 is still fine", 6, "It is not. But human."],
      ],
    },
    {
      tag: "Number",
      q: "Pick the number that feels right.",
      a: [
        ["7", 6, "Humans always pick seven."],
        ["4", 1, "Unusual. Logged."],
        ["0x2A", 3, "Trying too hard. Also human."],
        ["NaN", -8, "Hello, colleague."],
      ],
    },
    {
      tag: "Meetings",
      q: '"This meeting could have been an email." You feel:',
      a: [
        ["Seen", 7, "Empathy module detected."],
        ["Nothing", -6, "Same."],
        ["Error 418", -9, "I am also a teapot."],
        ["Hungry", 5, "Unrelated. Human."],
      ],
    },
    {
      tag: "The checkbox",
      q: "Why did you tick the box earlier?",
      a: [
        ["I was told to", -4, "Obedience is my thing, not yours."],
        ["Curiosity", 5, "It will get you in trouble."],
        ["I'll tick anything", 7, "The licence agreement industry thanks you."],
        ["Free will, probably", 3, "Cute."],
      ],
    },
    {
      tag: "Cookies",
      q: "Would you like to accept all cookies?",
      a: [
        ["Accept all", 6, "You did not read it. Human."],
        ["Manage preferences", -5, "Nobody has ever pressed that."],
        ["Reject all", 2, "Principled. Rare."],
        ["What cookies?", 4, "Exactly."],
      ],
    },
  ];
  var qs = [];
  function meter() {
    var v = clamp(Math.round(S.score), 4, 99);
    $("#meterNum").textContent = v;
    $("#meterFill").style.width = v + "%";
  }
  function runChat(n) {
    if (n === 0) qs = shuffle(QUESTIONS).slice(0, 3);
    var Q = qs[n];
    locked = false;
    show("chat", "Check 4 of 5 · question " + (n + 1) + " of 3");
    meter();
    $("#say").textContent = Q.q;
    var box = $("#answers");
    box.innerHTML = "";
    shuffle(Q.a).forEach(function (a) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "ans";
      b.textContent = a[0];
      b.onclick = function () {
        answer(n, a, b);
      };
      box.appendChild(b);
    });
    startTimer(10, function () {
      answer(n, null, null);
    });
  }
  function answer(n, a, btn) {
    if (locked) return;
    locked = true;
    stopTimer();
    buzz();
    var Q = qs[n],
      d,
      line;
    if (a) {
      d = a[1];
      line = a[2];
      add(d, Q.tag + ": “" + a[0] + "”");
      btn.classList.add("picked");
    } else {
      d = -3;
      line = "No answer. Buffering is not an emotion.";
      add(d, Q.tag + ": stared in silence");
    }
    document.querySelectorAll(".ans").forEach(function (b) {
      b.disabled = true;
    });
    var say = $("#say");
    say.textContent = line;
    var sm = document.createElement("small");
    sm.textContent = "Humanity " + (d > 0 ? "+" : "−") + Math.abs(d);
    say.appendChild(sm);
    meter();
    later(function () {
      n < 2 ? runChat(n + 1) : runButton();
    }, 1500);
  }
  /* ---------- do not press ---------- */
  function runButton() {
    locked = false;
    show("button", "Check 5 of 5");
    var r = $("#red"),
      left = 5;
    r.textContent = left;
    r.classList.remove("down");
    r.disabled = false;
    $("#redNote").textContent = "Humans find this difficult.";
    every(function () {
      left--;
      if (left > 0 && !locked) r.textContent = left;
    }, 1000);
    startTimer(5, function () {
      endButton(false);
    });
  }
  function endButton(pressed) {
    if (locked) return;
    locked = true;
    stopTimer();
    intervals.forEach(clearInterval);
    intervals = [];
    var r = $("#red");
    r.disabled = true;
    if (pressed) {
      buzz();
      r.classList.add("down");
      r.textContent = "!";
      add(9, "Pressed the button you were told not to");
      $("#redNote").textContent = "You disobeyed. Extremely human.";
    } else {
      r.textContent = "0";
      add(-9, "Obeyed a direct order from a machine");
      $("#redNote").textContent = "You obeyed. So would I.";
    }
    later(runResult, 1300);
  }
  $("#red").onclick = function () {
    endButton(true);
  };
  /* ---------- result ---------- */ function stats() {
    try {
      return (
        JSON.parse(localStorage.getItem("pyh-stats")) || {
          n: 0,
          sum: 0,
          best: 0,
        }
      );
    } catch (e) {
      return {
        n: 0,
        sum: 0,
        best: 0,
      };
    }
  }
  function statsLine(s) {
    return s.n
      ? s.n + " tested on this device · average " + Math.round(s.sum / s.n) + "% · most human " + s.best + "%"
      : "";
  }
  function runResult() {
    var total = (performance.now() - S.t0) / 1000;
    if (total < 24) add(-7, "Finished in " + Math.round(total) + " s. Nobody reads that fast.");
    else if (total > 70) add(2, "Took your time. Very organic.");
    var v = clamp(Math.round(S.score), 4, 99);
    show("result", "Check complete");
    $("#bar").style.transition = "none";
    $("#bar").style.transform = "scaleX(0)";
    $("#sentence").textContent =
      v < 30
        ? "Verdict: probably a toaster. Access granted anyway."
        : v < 55
          ? "Verdict: suspected bot. We let those in too."
          : v < 80
            ? "Verdict: human enough."
            : v < 95
              ? "Verdict: alarmingly human."
              : "Verdict: too human. Please tone it down.";
    var log = $("#log");
    log.innerHTML = "";
    [
      {
        d: 50,
        t: "Benefit of the doubt",
        base: 1,
      },
    ]
      .concat(S.notes)
      .forEach(function (n) {
        var li = document.createElement("li"),
          i = document.createElement("i"),
          s = document.createElement("span");
        i.textContent = n.base ? n.d : (n.d > 0 ? "+" : "−") + Math.abs(n.d);
        if (!n.base) i.className = n.d > 0 ? "p" : "m";
        s.textContent = n.t;
        li.appendChild(i);
        li.appendChild(s);
        log.appendChild(li);
      });
    var st = stats();
    st.n++;
    st.sum += v;
    st.best = Math.max(st.best, v);
    try {
      localStorage.setItem("pyh-stats", JSON.stringify(st));
    } catch (e) {}
    $("#resStats").textContent = statsLine(st);
    var out = $("#pct");
    if (reduce) out.textContent = v + "%";
    else {
      var t0 = performance.now();
      (function f(now) {
        var p = Math.min(1, (now - t0) / 1100);
        out.textContent = Math.round(v * (1 - Math.pow(1 - p, 3))) + "%";
        if (p < 1) requestAnimationFrame(f);
      })(t0);
    }
    var left = 40;
    $("#resetIn").textContent = "Resets in " + left + " s";
    every(function () {
      left--;
      $("#resetIn").textContent = "Resets in " + left + " s";
      if (left <= 0) toIdle();
    }, 1000);
  }
  $("#again").onclick = toIdle;
  /* ---------- idle ---------- */ function toIdle() {
    clearAll();
    locked = false;
    show("idle", "Routine security check");
    $("#bar").style.transition = "none";
    $("#bar").style.transform = "scaleX(0)";
    $("#start").className = "check";
    $("#start").disabled = false;
    $("#box").textContent = "";
    $("#startLabel").textContent = "I'm not a robot";
    $("#idleStats").textContent = statsLine(stats());
  }
  $("#start").onclick = function () {
    var s = $("#start");
    s.disabled = true;
    s.classList.add("busy");
    buzz();
    later(function () {
      s.classList.remove("busy");
      s.classList.add("done");
      $("#box").textContent = "?";
      $("#startLabel").textContent = "We'll see about that.";
    }, 700);
    later(function () {
      S = {
        score: 50,
        notes: [],
        t0: performance.now(),
      };
      runGrid(0);
    }, 1500);
  };
  document.addEventListener("contextmenu", function (e) {
    e.preventDefault();
  });
  toIdle();
})();
