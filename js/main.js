/* Dreams by DV8 Hotel: concept site by PT Digital Studio
   Vanilla JS, no dependencies. The booking flow is a front-end demo: nothing is sent anywhere. */
(function () {
  var $ = function (s, r) {
      return (r || document).querySelector(s);
    },
    $$ = function (s, r) {
      return Array.prototype.slice.call((r || document).querySelectorAll(s));
    };
  var IMG = {
    queen: "img/room-queen-city-view.jpg",
    queen2: "img/room-queen-city-view-2.jpg",
    king: "img/room-king-city-view.jpg",
    dreams: "img/room-dreams.jpg",
    exec: "img/room-executive-corporate.jpg",
    suite: "img/room-premium-suite.jpg",
  };
  var U = "https://dreamsbydv8hotel.com/wp-content/uploads/2025/";
  var ROOMS = [
    {
      id: "queen",
      name: "Queen City View",
      price: 97950,
      capA: 2,
      capC: 1,
      img: IMG.queen,
      hi: U + "05/queen-City.jpeg",
      alt: "Queen City View room with a white bed, tall windows and a balcony door facing the city",
      desc: "Tall windows, a balcony door and the Surulere skyline. Sleeps 2 adults, breakfast included.",
      short: "Sleeps 2 adults",
    },
    {
      id: "queen2",
      name: "Queen City View II",
      price: 97950,
      capA: 2,
      capC: 1,
      img: IMG.queen2,
      hi: U + "06/queen-City-21.jpg",
      alt: "Queen City View II room with a work desk, wall-mounted TV and a window over the neighbourhood",
      desc: "The same city view, with a work desk by the window and a wall-mounted TV. Sleeps 2 adults.",
      short: "Sleeps 2 adults",
    },
    {
      id: "dreams",
      name: "Dreams Room",
      price: 97950,
      capA: 2,
      capC: 1,
      img: IMG.dreams,
      hi: U + "06/dreams-room.png",
      alt: "Dreams Room with a cove-lit ceiling, city artwork and soft coloured light",
      desc: "A cove-lit ceiling, city artwork and the hotel's own mood lighting. Sleeps 2 adults, breakfast included.",
      short: "Sleeps 2 adults",
    },
    {
      id: "exec",
      name: "Executive Corporate",
      price: 135900,
      capA: 2,
      capC: 1,
      img: IMG.exec,
      hi: U + "06/executive-cooperate.jpg",
      alt: "Executive Corporate room lit in blue with a large white bed",
      desc: "27 m² with a choice of king or twin beds. Sleeps 2 adults and 1 child, breakfast included.",
      short: "27 m²",
    },
    {
      id: "suite",
      name: "Premium Suite",
      price: 160000,
      capA: 3,
      capC: 1,
      img: IMG.suite,
      hi: U + "06/premium-suite-room.jpg",
      alt: "Premium Suite lounge with an armchair, a marble table and a wall-mounted TV framed in light",
      desc: "42 m² with a private lounge, sofa and smart TV. Sleeps 3 adults and 1 child, breakfast included.",
      short: "42 m²",
    },
    {
      id: "king",
      name: "King City View",
      price: null,
      capA: 2,
      capC: 1,
      img: IMG.king,
      hi: U + "06/WhatsApp-Image-2025-05-30-at-22.00.42.jpeg",
      alt: "King City View room in warm earth tones with a king-size bed and brass bedside lamps",
      desc: "Earth tones, soft recessed lighting, a king-size bed and a lounge chair. Sleeps 2 adults.",
      short: "Sleeps 2 adults",
    },
  ];
  var TRIPS = {
    work: { room: "exec", label: "Our pick for a work trip" },
    two: { room: "king", label: "Our pick for two" },
    night: { room: "queen", label: "Our pick before a night at Stardom" },
    family: { room: "suite", label: "Our pick for families and celebrations" },
  };
  var state = { adults: 2, children: 0, room: "queen", step: 1, pay: "hotel", guest: {} };
  var calm = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var naira = function (n) {
    return "\u20A6" + n.toLocaleString("en-NG");
  };
  var byId = function (id) {
    return ROOMS.filter(function (r) {
      return r.id === id;
    })[0];
  };

  /* sharper originals when online */
  function upgrade(img, hi) {
    if (!hi) return;
    var t = new Image();
    t.onload = function () {
      if (t.naturalWidth >= img.naturalWidth) img.src = hi;
    };
    t.src = hi;
  }
  $$("img[data-hi]").forEach(function (i) {
    upgrade(i, i.dataset.hi);
  });
  (function () {
    var l = new Image();
    l.onload = function () {
      var b = $("#brandText"),
        im = document.createElement("img");
      im.src = l.src;
      im.alt = "Dreams by DV8";
      b.parentNode.insertBefore(im, b);
      b.className = "sr";
      $("#brandSub").className = "sr";
    };
    l.src = "https://dreamsbydv8hotel.com/wp-content/uploads/2023/09/logo-removebg-preview-1.png";
  })();

  var nb = $("#notesBtn");
  nb.addEventListener("click", function () {
    var on = document.body.classList.toggle("notes-on");
    nb.setAttribute("aria-pressed", on);
    nb.textContent = on ? "Hide design notes" : "Show design notes";
  });

  var mb = $("#menuBtn"),
    mn = $("#mnav");
  mb.addEventListener("click", function () {
    var o = mn.classList.toggle("open");
    mb.setAttribute("aria-expanded", o);
  });
  $$("a", mn).forEach(function (a) {
    a.addEventListener("click", function () {
      mn.classList.remove("open");
      mb.setAttribute("aria-expanded", "false");
    });
  });

  /* dates */
  var ci = $("#ci"),
    co = $("#co");
  function iso(d) {
    var z = function (n) {
      return (n < 10 ? "0" : "") + n;
    };
    return d.getFullYear() + "-" + z(d.getMonth() + 1) + "-" + z(d.getDate());
  }
  function addDays(s, n) {
    var p = s.split("-");
    var d = new Date(+p[0], +p[1] - 1, +p[2]);
    d.setDate(d.getDate() + n);
    return d;
  }
  var today = new Date();
  ci.min = iso(today);
  ci.value = iso(today);
  co.value = iso(addDays(ci.value, 1));
  co.min = co.value;
  ci.addEventListener("change", function () {
    if (!ci.value) return;
    var m = iso(addDays(ci.value, 1));
    co.min = m;
    if (!co.value || co.value < m) co.value = m;
  });
  function nights() {
    if (!ci.value || !co.value) return 0;
    return Math.round((addDays(co.value, 0) - addDays(ci.value, 0)) / 864e5);
  }
  function fmt(s) {
    return addDays(s, 0).toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" });
  }

  /* steppers */
  var LIM = { adults: [1, 8], children: [0, 4] };
  function paintSteps() {
    $("#adOut").textContent = state.adults;
    $("#chOut").textContent = state.children;
    $$("[data-step]").forEach(function (b) {
      var k = b.dataset.step,
        v = state[k] + +b.dataset.d;
      b.disabled = v < LIM[k][0] || v > LIM[k][1];
    });
  }
  $$("[data-step]").forEach(function (b) {
    b.addEventListener("click", function () {
      var k = b.dataset.step;
      state[k] = Math.min(LIM[k][1], Math.max(LIM[k][0], state[k] + +b.dataset.d));
      paintSteps();
    });
  });
  paintSteps();

  /* rooms: one stage, every room and rate in the rail under it */
  var EASE = "cubic-bezier(.23,1,.32,1)",
    rail = $("#rail"),
    sBox = $("#sPhoto"),
    view = "queen";
  rail.innerHTML = ROOMS.map(function (r) {
    return (
      '<button type="button" role="tab" data-rail="' +
      r.id +
      '" aria-selected="false"><img src="' +
      r.img +
      '" alt=""><span><span class="n">' +
      r.name +
      '</span><span class="p">' +
      (r.price ? naira(r.price) : "On request") +
      "</span></span></button>"
    );
  }).join("");
  function showRoom(id, pick, quiet) {
    var r = byId(id);
    view = id;
    if (r.price) state.room = id;
    $$("[data-rail]").forEach(function (b) {
      var on = b.dataset.rail === id;
      b.setAttribute("aria-selected", on);
      b.tabIndex = on ? 0 : -1;
      if (on && !quiet && window.innerWidth < 960)
        rail.scrollTo({ left: b.offsetLeft - rail.offsetLeft - 16, behavior: calm ? "auto" : "smooth" });
    });
    var olds = $$("img", sBox),
      im = document.createElement("img");
    im.src = r.img;
    im.alt = r.alt;
    sBox.appendChild(im);
    upgrade(im, r.hi);
    if (quiet || calm || !im.animate) {
      olds.forEach(function (o) {
        o.remove();
      });
    } else {
      im.animate(
        [
          { opacity: 0, transform: "scale(1.05)", filter: "blur(8px)" },
          { opacity: 1, transform: "none", filter: "blur(0)" },
        ],
        { duration: 560, easing: EASE },
      ).onfinish = function () {
        olds.forEach(function (o) {
          o.remove();
        });
      };
      $("#sText").animate(
        [
          { opacity: 0, transform: "translateY(10px)" },
          { opacity: 1, transform: "none" },
        ],
        { duration: 380, easing: EASE },
      );
    }
    $("#sPick").textContent = pick || "";
    $("#sName").textContent = r.name;
    $("#sDesc").textContent = r.desc;
    $("#sAmt").textContent = r.price ? naira(r.price) : "Rate on request";
    $("#sSub").textContent = r.price ? "from, per night" : "The front desk confirms today's rate";
    $("#sBook").textContent = r.price ? "Book this room" : "Call the hotel";
  }
  $$("[data-rail]").forEach(function (b) {
    b.addEventListener("click", function () {
      $$("[data-trip]").forEach(function (o) {
        o.setAttribute("aria-pressed", "false");
      });
      showRoom(b.dataset.rail);
    });
  });
  rail.addEventListener("keydown", function (e) {
    var t = $$("[data-rail]"),
      i = t.indexOf(document.activeElement);
    if (i < 0) return;
    var n = e.key === "ArrowRight" ? i + 1 : e.key === "ArrowLeft" ? i - 1 : -9;
    if (n === -9) return;
    e.preventDefault();
    n = (n + t.length) % t.length;
    t[n].focus();
    t[n].click();
  });
  $$("[data-trip]").forEach(function (c) {
    c.addEventListener("click", function () {
      var was = c.getAttribute("aria-pressed") === "true";
      $$("[data-trip]").forEach(function (o) {
        o.setAttribute("aria-pressed", "false");
      });
      if (was) {
        $("#sPick").textContent = "";
        return;
      }
      c.setAttribute("aria-pressed", "true");
      var t = TRIPS[c.dataset.trip];
      showRoom(t.room, t.label);
    });
  });
  $("#sBook").addEventListener("click", function () {
    var r = byId(view);
    if (!r.price) {
      location.href = "tel:+2349041111120";
      return;
    }
    state.room = view;
    openBook();
  });
  showRoom("queen", "", true);

  /* hero: the same hotel by day and by night, set from the Lagos clock */
  var hero = $("#hero");
  function setMode(m) {
    hero.dataset.mode = m;
    $$("[data-mode-btn]").forEach(function (b) {
      b.setAttribute("aria-pressed", b.dataset.modeBtn === m);
    });
    $("#modeNote").textContent =
      m === "day" ? "By day: morning light in a Queen City View room." : "By night: the lamps come on.";
  }
  $$("[data-mode-btn]").forEach(function (b) {
    b.addEventListener("click", function () {
      setMode(b.dataset.modeBtn);
    });
  });
  setMode(
    (function () {
      var h = lagosNow().h;
      return h >= 6 && h < 18 ? "day" : "night";
    })(),
  );

  /* rooftop status, on the Lagos clock */
  var HOURS = { 0: [12, 23], 3: [15, 23], 4: [15, 23], 5: [12, 23], 6: [12, 23] },
    DAYN = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  function h12(h) {
    return h === 12 ? "12 noon" : h > 12 ? h - 12 + "pm" : h + "am";
  }
  function lagosNow() {
    try {
      var p = new Intl.DateTimeFormat("en-GB", {
          timeZone: "Africa/Lagos",
          weekday: "short",
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }).formatToParts(new Date()),
        o = {};
      p.forEach(function (x) {
        o[x.type] = x.value;
      });
      return {
        d: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(o.weekday),
        h: (+o.hour % 24) + +o.minute / 60,
      };
    } catch (e) {
      var n = new Date();
      return { d: n.getDay(), h: n.getHours() + n.getMinutes() / 60 };
    }
  }
  function roof() {
    var n = lagosNow(),
      hr = HOURS[n.d],
      open = !!hr && n.h >= hr[0] && n.h < hr[1],
      long;
    if (open) long = "Open now, until " + h12(hr[1]) + " tonight";
    else if (hr && n.h < hr[0]) long = "Opens today at " + h12(hr[0]);
    else {
      var i = 1,
        d;
      for (; i <= 7; i++) {
        d = (n.d + i) % 7;
        if (HOURS[d]) break;
      }
      long = "Closed right now. Opens " + (i === 1 ? "tomorrow" : DAYN[d]) + " at " + h12(HOURS[d][0]);
    }
    $$("[data-dot]").forEach(function (e) {
      e.classList.toggle("open", open);
    });
    $$("[data-status-long]").forEach(function (e) {
      e.textContent = long;
    });
    $$("#hours tr").forEach(function (tr) {
      tr.classList.toggle("today", tr.dataset.days.split(",").indexOf(String(n.d)) > -1);
    });
  }
  roof();
  setInterval(roof, 60000);

  /* map on request */
  $("#mapBtn").addEventListener("click", function () {
    var f = document.createElement("iframe");
    f.title = "Map showing 30 Adelabu Street, Surulere, Lagos";
    f.referrerPolicy = "no-referrer-when-downgrade";
    f.src = "https://www.google.com/maps?q=30+Adelabu+Street,+Surulere,+Lagos&output=embed";
    $("#map").appendChild(f);
  });

  /* phone bar */
  var mbar = $("#mbar"),
    slab = $("#slab");
  var head = $(".head"),
    hs = $("#headSum");
  function shortD(s) {
    return addDays(s, 0).toLocaleDateString("en-GB", { day: "numeric", month: "short" });
  }
  function sum() {
    if (!ci.value || !co.value) return;
    var g = state.adults + state.children;
    hs.textContent =
      shortD(ci.value) + " to " + shortD(co.value) + ", " + g + (g === 1 ? " guest" : " guests");
  }
  [ci, co].forEach(function (i) {
    i.addEventListener("change", sum);
  });
  $$("[data-step]").forEach(function (b) {
    b.addEventListener("click", sum);
  });
  sum();
  function bar() {
    var b = slab.getBoundingClientRect().bottom;
    mbar.classList.toggle("show", b < 0);
    head.classList.toggle("scrolled", b < 70);
  }
  window.addEventListener("scroll", bar, { passive: true });
  bar();
  $("#yr").textContent = new Date().getFullYear();

  /* booking */
  var dlg = $("#dlg"),
    body = $("#dlgBody");
  function need(r) {
    return Math.max(1, Math.ceil(state.adults / r.capA), Math.ceil(state.children / r.capC));
  }
  function total(r) {
    return r.price * nights() * need(r);
  }
  function plural(n, w) {
    return n + " " + w + (n === 1 ? "" : "s");
  }
  function kids() {
    return state.children === 1 ? "1 child" : state.children + " children";
  }
  function meta() {
    $("#dlgMeta").textContent =
      fmt(ci.value) +
      " to " +
      fmt(co.value) +
      ", " +
      plural(nights(), "night") +
      ", " +
      plural(state.adults, "adult") +
      (state.children ? " and " + kids() : "");
  }
  function foot() {
    var r = byId(state.room);
    $("#totAmt").textContent = naira(total(r));
    $("#totSub").textContent = plural(need(r), "room") + " for " + plural(nights(), "night");
  }
  function validDates() {
    var m = $("#slabMsg"),
      ok = ci.value && co.value && nights() > 0;
    m.textContent = ok ? "" : "Choose a check-out date after your check-in date.";
    m.classList.toggle("show", !ok);
    return ok;
  }
  function openBook() {
    if (!validDates()) {
      slab.scrollIntoView({ block: "center" });
      ci.focus();
      return;
    }
    if (!byId(state.room).price) state.room = "queen";
    state.step = 1;
    render(true);
    if (dlg.showModal) dlg.showModal();
    else dlg.setAttribute("open", "");
  }
  function closeBook() {
    if (dlg.close) dlg.close();
    else dlg.removeAttribute("open");
  }
  $$("[data-book]").forEach(function (b) {
    b.addEventListener("click", openBook);
  });
  slab.addEventListener("submit", function (e) {
    e.preventDefault();
    openBook();
  });
  $("#dlgClose").addEventListener("click", closeBook);
  $("#chg").addEventListener("click", function () {
    closeBook();
    slab.scrollIntoView({ block: "center", behavior: calm ? "auto" : "smooth" });
    setTimeout(
      function () {
        ci.focus();
      },
      calm ? 0 : 450,
    );
  });
  dlg.addEventListener("click", function (e) {
    if (e.target === dlg) closeBook();
  });
  function render(first) {
    meta();
    var s = state.step;
    $$(".steps i").forEach(function (el, i) {
      el.classList.toggle("on", i < Math.min(s, 3));
    });
    $("#backBtn").hidden = s === 1 || s === 4;
    $("#dlgFoot").style.display = s === 4 ? "none" : "";
    $(".steps").style.display = s === 4 ? "none" : "";
    $("#stepLabel").textContent =
      s === 1
        ? "Step 1 of 3: choose a room"
        : s === 2
          ? "Step 2 of 3: your details"
          : s === 3
            ? "Step 3 of 3: review and reserve"
            : "";
    $("#nextBtn").textContent = s === 3 ? "Reserve room" : "Continue";
    if (s === 1) {
      body.innerHTML =
        ROOMS.filter(function (r) {
          return r.price;
        })
          .map(function (r) {
            var n = need(r);
            return (
              '<label class="opt"><input type="radio" name="rm" value="' +
              r.id +
              '"' +
              (r.id === state.room ? " checked" : "") +
              '><img src="' +
              r.img +
              '" alt=""><span><span class="n">' +
              r.name +
              '</span><span class="d">' +
              (n > 1 ? n + " rooms for your group" : r.short) +
              ", " +
              naira(r.price) +
              ' a night</span><span class="t">' +
              naira(total(r)) +
              " total</span></span></label>"
            );
          })
          .join("") +
        '<p class="sheet-tip">Want the King City View? Call +234 904 111 1120 and the front desk will confirm today\'s rate.</p>';
      $$("input[name=rm]", body).forEach(function (i) {
        i.addEventListener("change", function () {
          state.room = i.value;
          foot();
        });
      });
    }
    if (s === 2) {
      var g = state.guest;
      body.innerHTML =
        '<form class="frm" id="gf" novalidate>' +
        '<label>Full name<input name="name" autocomplete="name"><span class="err">Enter the name the booking is under.</span></label>' +
        '<label>Phone or WhatsApp number<input name="phone" type="tel" autocomplete="tel" inputmode="tel" placeholder="0803 000 0000"><span class="err">Enter a phone number we can reach you on.</span></label>' +
        '<label>Email<input name="email" type="email" autocomplete="email"><span class="err">Enter an email address for your confirmation.</span></label>' +
        '<label>Arrival time, if you know it<select name="eta"><option>Not sure yet</option><option>Morning</option><option>Afternoon</option><option>Evening</option><option>After 10pm</option></select></label>' +
        '<label>Anything we should know?<textarea name="note" placeholder="Twin beds, a birthday, an early check-in"></textarea></label></form>';
      var f = $("#gf");
      ["name", "phone", "email", "note"].forEach(function (k) {
        if (g[k]) f[k].value = g[k];
      });
      if (g.eta) f.eta.value = g.eta;
      f.addEventListener("submit", function (e) {
        e.preventDefault();
        next();
      });
    }
    if (s === 3) {
      var r = byId(state.room);
      body.innerHTML =
        '<ul class="sum">' +
        "<li><span>Room</span><b>" +
        r.name +
        (need(r) > 1 ? " × " + need(r) : "") +
        "</b></li><li><span>Dates</span><b>" +
        fmt(ci.value) +
        " to " +
        fmt(co.value) +
        "</b></li>" +
        "<li><span>Guests</span><b>" +
        plural(state.adults, "adult") +
        (state.children ? ", " + kids() : "") +
        "</b></li>" +
        '<li><span>Name</span><b id="sumName"></b></li><li><span>Contact</span><b id="sumContact"></b></li>' +
        "<li><span>" +
        naira(r.price) +
        " × " +
        plural(nights(), "night") +
        (need(r) > 1 ? " × " + need(r) + " rooms" : "") +
        "</span><b>" +
        naira(total(r)) +
        "</b></li></ul>" +
        '<div class="pay" role="radiogroup" aria-label="How would you like to pay?"><label><input type="radio" name="pay" value="hotel"' +
        (state.pay === "hotel" ? " checked" : "") +
        "><span>Pay at the hotel<small>Reserve now and settle at check-in.</small></span></label>" +
        '<label><input type="radio" name="pay" value="online"' +
        (state.pay === "online" ? " checked" : "") +
        "><span>Pay online now<small>Card or bank transfer. Switched off in this concept.</small></span></label></div>";
      $("#sumName").textContent = state.guest.name;
      $("#sumContact").textContent = state.guest.phone + ", " + state.guest.email;
      $$("input[name=pay]", body).forEach(function (i) {
        i.addEventListener("change", function () {
          state.pay = i.value;
        });
      });
    }
    if (s === 4) {
      body.innerHTML =
        '<div class="done"><h3>That\'s the whole booking.</h3><p>Three short steps, with the price visible all the way through.</p>' +
        '<p class="flag"><b>This is a design concept, so nothing was sent and no room was reserved.</b> On the live site this step holds the room and sends the guest a confirmation by email and WhatsApp.</p>' +
        '<p><button class="btn" type="button" id="doneBtn">Back to the site</button></p></div>';
      $("#doneBtn").addEventListener("click", closeBook);
    }
    foot();
    body.scrollTop = 0;
    if (!first && !calm && body.animate)
      body.animate(
        [
          { opacity: 0, transform: "translateY(8px)" },
          { opacity: 1, transform: "none" },
        ],
        { duration: 220, easing: "cubic-bezier(.23,1,.32,1)" },
      );
  }
  function saveGuest() {
    var f = $("#gf");
    if (!f) return;
    state.guest = {
      name: f.name.value.trim(),
      phone: f.phone.value.trim(),
      email: f.email.value.trim(),
      eta: f.eta.value,
      note: f.note.value,
    };
  }
  function next() {
    if (state.step === 2) {
      saveGuest();
      var f = $("#gf"),
        g = state.guest,
        bad = [];
      var chk = function (el, ok) {
        el.parentNode.classList.toggle("bad", !ok);
        if (!ok) bad.push(el);
      };
      chk(f.name, g.name.length > 1);
      chk(f.phone, g.phone.replace(/\D/g, "").length >= 7);
      chk(f.email, /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(g.email));
      if (bad.length) {
        bad[0].focus();
        return;
      }
    }
    state.step = Math.min(4, state.step + 1);
    render();
  }
  $("#nextBtn").addEventListener("click", next);

  /* evening chapters: one photograph, uncovered from its foot as each chapter arrives */
  var fImgs = $$("#chFrame img"),
    dots = $$(".ch-dots i"),
    chs = $$(".ch");
  $$(".ch-photo img").forEach(function (im, i) {
    im.src = fImgs[i].src;
    upgrade(im, fImgs[i].dataset.hi);
  });
  function chapter(n) {
    fImgs.forEach(function (im, i) {
      im.classList.toggle("on", i <= n);
    });
    dots.forEach(function (d, i) {
      d.classList.toggle("on", i <= n);
    });
  }
  if ("IntersectionObserver" in window) {
    var co2 = new IntersectionObserver(
      function (es) {
        es.forEach(function (e) {
          if (e.isIntersecting) chapter(chs.indexOf(e.target));
        });
      },
      { rootMargin: "-48% 0px -48% 0px" },
    );
    chs.forEach(function (c) {
      co2.observe(c);
    });
    var am = $("#amen"),
      ao = new IntersectionObserver(
        function (es) {
          if (es[0].isIntersecting) {
            am.classList.add("in");
            ao.disconnect();
          }
        },
        { rootMargin: "0px 0px -15% 0px" },
      );
    ao.observe(am);
  } else {
    $("#amen").classList.add("in");
  }

  /* questions: first open, one open at a time, one always open */
  var qs = $$(".faq-q");
  qs.forEach(function (q) {
    q.addEventListener("click", function () {
      if (q.getAttribute("aria-expanded") === "true") return;
      qs.forEach(function (o) {
        o.setAttribute("aria-expanded", o === q);
        o.closest(".faq-item").classList.toggle("open", o === q);
      });
    });
  });

  /* closing statement: the words come up to full ink as you reach them */
  var st = $("#statement"),
    words = st.textContent.split(" ");
  st.setAttribute("aria-label", st.textContent);
  st.innerHTML = words
    .map(function (w, i) {
      return (
        '<span aria-hidden="true">' + w + "</span>" + (/\.$/.test(w) && i < words.length - 1 ? "<br>" : " ")
      );
    })
    .join("");
  var sp = $$("span", st);
  function lit() {
    var r = st.getBoundingClientRect(),
      vh = window.innerHeight,
      p = Math.max(0, Math.min(1, (vh * 0.92 - r.top) / (vh * 0.5))),
      n = Math.round(p * sp.length);
    sp.forEach(function (x, i) {
      x.classList.toggle("lit", i < n);
    });
  }
  window.addEventListener("scroll", lit, { passive: true });
  lit();
  $("#backBtn").addEventListener("click", function () {
    if (state.step === 2) saveGuest();
    state.step = Math.max(1, state.step - 1);
    render();
  });
})();
