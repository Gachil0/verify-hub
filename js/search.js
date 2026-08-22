(function () {
  var PAGE = 24;
  var shown = PAGE;
  var lastMatches = [];
  var activeQuery = "";
  var activeState = "";
  var activePerson = "";

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function stars(rating) {
    return Number(rating) >= 4.8 ? "★★★★★" : "★★★★☆";
  }

  function ratingLabel(rating) {
    var n = Number(rating);
    return n % 1 === 0 ? n.toFixed(1) : String(n);
  }

  function fillCategorySelect(select) {
    if (select.options.length > 1) return;
    var placeholder = select.getAttribute("data-placeholder") || "All jobs / categories";
    var selected = select.getAttribute("data-selected") || window.VH_queryParam("q") || window.VH_queryParam("category") || "";
    var matched = window.VH_matchCategory(selected);
    var first = document.createElement("option");
    first.value = "";
    first.textContent = placeholder;
    select.appendChild(first);
    (window.VH_CATEGORIES || []).forEach(function (cat) {
      var option = document.createElement("option");
      option.value = cat.label;
      option.textContent = cat.label;
      if ((matched && cat.id === matched.id) || cat.label.toLowerCase() === selected.toLowerCase()) {
        option.selected = true;
      }
      select.appendChild(option);
    });
  }

  function fillCategoryRadios(container) {
    if (container.getAttribute("data-filled") === "true") return;
    container.setAttribute("data-filled", "true");
    var name = container.getAttribute("data-name") || "cat";
    var selected = (window.VH_queryParam("q") || window.VH_queryParam("category") || "").toLowerCase();
    var matched = window.VH_matchCategory ? window.VH_matchCategory(selected) : null;
    var checked = matched ? matched.label : "";

    function addRadio(value, labelText) {
      var label = document.createElement("label");
      label.className = "radio";
      var input = document.createElement("input");
      input.type = "radio";
      input.name = name;
      input.value = value;
      if (value === checked) input.checked = true;
      label.appendChild(input);
      label.appendChild(document.createTextNode(" " + labelText));
      container.appendChild(label);
    }

    addRadio("", "All categories");
    (window.VH_CATEGORIES || []).forEach(function (cat) {
      addRadio(cat.label, cat.label);
    });
  }

  function currentQuery() {
    return activeQuery;
  }

  function currentState() {
    return activeState;
  }

  function setControls(query, state, person) {
    activeQuery = query || "";
    activeState = state || "";
    activePerson = person || "";
    document.querySelectorAll("select[data-nigeria-categories]").forEach(function (select) {
      select.value = activeQuery;
    });
    document.querySelectorAll("input[name='cat'], input[name='m-cat']").forEach(function (input) {
      input.checked = input.value === activeQuery;
    });
    document.querySelectorAll("select[data-nigeria-states]").forEach(function (select) {
      select.value = activeState;
    });
    document.querySelectorAll("input[name='loc'], input[name='m-loc']").forEach(function (input) {
      input.checked = input.value === activeState;
    });
    document.querySelectorAll("input[name='who']").forEach(function (input) {
      if (input.value !== activePerson) input.value = activePerson;
    });
  }

  function leftoverName(raw, category) {
    if (!raw) return "";
    if (!category) return String(raw).trim();
    var leftover = String(raw);
    var strips = [category.label, category.role, String(category.id || "").replace(/-/g, " ")];
    if (category.keywords) strips = strips.concat(String(category.keywords).split(/\s+/));
    strips.sort(function (a, b) { return b.length - a.length; });
    var i;
    for (i = 0; i < strips.length; i++) {
      var s = strips[i];
      if (!s || s.length < 4) continue;
      leftover = leftover.replace(new RegExp("\\b" + s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "\\b", "ig"), " ");
    }
    return leftover.replace(/\s+/g, " ").trim();
  }

  function parseJobAndName(raw, whoParam) {
    var q = (raw || "").trim();
    var who = (whoParam || "").trim();
    var category = window.VH_matchCategory ? window.VH_matchCategory(q) : null;
    var person = who || leftoverName(q, category);
    return {
      category: category,
      query: category ? category.label : q,
      person: person
    };
  }

  function personHaystack(person) {
    return (
      person.name + " " +
      person.first + " " +
      person.last + " " +
      person.business + " " +
      (person.contact && person.contact.phone ? person.contact.phone : "")
    ).toLowerCase();
  }

  function matchesPerson(person, needle) {
    if (!needle) return true;
    var text = personHaystack(person);
    var parts = needle.toLowerCase().split(/\s+/).filter(Boolean);
    return parts.every(function (part) {
      return text.indexOf(part) !== -1;
    });
  }

  function nameScore(person, needle) {
    if (!needle) return 0;
    var n = needle.toLowerCase().trim();
    var full = (person.name || "").toLowerCase();
    var first = (person.first || "").toLowerCase();
    var last = (person.last || "").toLowerCase();
    var biz = (person.business || "").toLowerCase();
    if (full === n) return 100;
    if (first + " " + last === n) return 100;
    if (last === n) return 80;
    if (first === n) return 70;
    if (full.indexOf(n) !== -1) return 60;
    if (biz.toLowerCase().indexOf(n) !== -1) return 40;
    return 20;
  }

  function jobText(person) {
    return (person.category + " " + person.role + " " + person.keywords + " " + person.jobs.join(" ")).toLowerCase();
  }

  function matchesJobQuery(person, needle) {
    if (!needle) return true;
    var text = jobText(person);
    if (text.indexOf(needle) === -1) return false;
    if (needle.length >= 4) return true;
    var words = text.split(/[^a-z0-9]+/);
    return words.indexOf(needle) !== -1;
  }

  function filterProviders() {
    var parsed = parseJobAndName(currentQuery(), activePerson);
    var state = currentState();
    var category = parsed.category;
    var needle = (parsed.category ? "" : currentQuery()).toLowerCase().trim();
    var personNeedle = parsed.person;
    var list = window.VH_listProviders
      ? window.VH_listProviders(category ? category.id : "", state, !!personNeedle && !category)
      : (window.VH_PROVIDERS || []);

    return list.filter(function (person) {
      if (person.pinFirst) {
        if (category && person.categoryId !== category.id) return false;
        if (state && person.state !== state) return false;
        if (personNeedle && !matchesPerson(person, personNeedle)) return false;
        return true;
      }
      if (state && person.state !== state) return false;
      if (category && person.categoryId !== category.id) return false;
      if (!category && needle && !personNeedle) return matchesJobQuery(person, needle);
      if (personNeedle && !matchesPerson(person, personNeedle)) return false;
      return true;
    }).sort(function (a, b) {
      if (!!a.pinFirst !== !!b.pinFirst) return a.pinFirst ? -1 : 1;
      if (personNeedle) {
        var as = nameScore(a, personNeedle);
        var bs = nameScore(b, personNeedle);
        if (as !== bs) return bs - as;
      }
      if (!!a.isMd !== !!b.isMd) return a.isMd ? -1 : 1;
      if (a.state !== b.state) return a.state.localeCompare(b.state);
      if (a.city !== b.city) return a.city.localeCompare(b.city);
      if (b.rating !== a.rating) return b.rating - a.rating;
      return b.reviews - a.reviews;
    });
  }

  function badges(person) {
    var html = "";
    if (person.verified) html += '<span class="badge vh-verified">Verify Hub Verified</span>';
    if (person.identity) html += '<span class="badge badge-verified badge-check">Identity</span>';
    if (person.phone) html += '<span class="badge badge-verified badge-check">Phone</span>';
    if (person.businessCheck) html += '<span class="badge badge-info badge-check">Business</span>';
    if (person.professional) html += '<span class="badge badge-info badge-check">Professional</span>';
    return html;
  }

  function moneyShort(naira) {
    var n = Number(naira);
    if (n >= 1000000) {
      var m = n / 1000000;
      return "₦" + (m % 1 === 0 ? m.toFixed(0) : m.toFixed(1)) + "m";
    }
    return "₦" + Math.round(n / 1000) + "k";
  }

  function cardHtml(person) {
    var photoClass = person.photoFocus === "suit" ? " class=\"photo-suit\"" : "";
    var photo = person.photo
      ? '<img src="' + escapeHtml(person.photo) + '" alt="Portrait of ' + escapeHtml(person.name) + '"' + photoClass + ">"
      : escapeHtml(person.initials);
    var verified = person.verified ? '<span class="badge vh-verified" style="margin-top:0.4rem;">Verify Hub Verified</span>' : "";
    var isDpan = person.company === "DPAN" || person.isFactoryMd || person.categoryId === "peugeot";
    var mdBadge = person.isFactoryMd
      ? '<span class="badge badge-gold badge-check" style="margin-top:0.4rem;">MD · DPAN</span>'
      : person.isMd && isDpan
        ? '<span class="badge badge-gold badge-check" style="margin-top:0.4rem;">MD · DPAN ' + escapeHtml(person.city) + "</span>"
        : isDpan
          ? '<span class="badge badge-info badge-check" style="margin-top:0.4rem;">DPAN</span>'
          : person.isMd
            ? '<span class="badge badge-gold badge-check" style="margin-top:0.4rem;">MD of ' + escapeHtml(person.city) + "</span>"
            : "";
    var roleLine = person.isFactoryMd
      ? ("Managing Director, DPAN · " + person.city + ", " + person.state)
      : isDpan && person.isMd
        ? ("MD, DPAN " + person.city + " · " + person.state)
        : isDpan
          ? (person.role + " · DPAN " + person.city + ", " + person.state)
          : person.isMd
            ? ("MD of " + person.city + " · " + person.category + " · " + person.city + ", " + person.state)
            : (person.role + " · " + person.city + ", " + person.state);
    return (
      '<article class="provider-card" data-provider-id="' + escapeHtml(person.id) + '" data-state="' + escapeHtml(person.state) + '" data-category="' + escapeHtml(person.categoryId) + '">' +
        '<div class="provider-card-top">' +
          '<div class="avatar avatar-md avatar-ring' + (person.photo ? "" : " " + escapeHtml(person.avatar || "av-1")) + '">' + photo + "</div>" +
          '<div class="provider-info">' +
            "<h3>" + escapeHtml(person.isFactoryMd ? person.name : person.business) + "</h3>" +
            (person.isFactoryMd
              ? ""
              : '<p class="muted">' + escapeHtml(person.name) + "</p>") +
            '<p class="muted">' + escapeHtml(roleLine) + "</p>" +
            mdBadge +
            verified +
          "</div>" +
        "</div>" +
        '<div class="provider-stats">' +
          "<div><span>" + ratingLabel(person.rating) + " ★</span><small>" + person.reviews + " reviews</small></div>" +
          "<div><span>" + person.years + " yrs</span><small>Experience</small></div>" +
          "<div><span>" + moneyShort(person.price) + "</span><small>Starting from</small></div>" +
        "</div>" +
        '<p class="desc">' + escapeHtml(person.blurb) + " Jobs: " + escapeHtml(person.jobs.join(", ")) + ".</p>" +
        '<div class="provider-card-actions">' +
          '<a class="btn btn-primary btn-sm" href="provider-profile.html?id=' + encodeURIComponent(person.id) + '">View Profile</a>' +
          '<a class="btn btn-secondary btn-sm" href="provider-profile.html?id=' + encodeURIComponent(person.id) + '#contact">Contact</a>' +
        "</div>" +
      "</article>"
    );
  }

  function summaryText(count, query, state, person) {
    var job = query || "all jobs";
    var place = state || "all 36 states and the FCT";
    if (count === 0) return "No matching providers";
    if (person) {
      return "Showing <strong>" + count + "</strong> " + job.toLowerCase() + " result" + (count === 1 ? "" : "s") + " for <strong>" + person + "</strong> in " + place;
    }
    return "Showing <strong>" + count + "</strong> " + job.toLowerCase() + " providers in " + place;
  }

  function render() {
    var stack = document.getElementById("results-stack");
    if (!stack) return;

    var query = currentQuery();
    var state = currentState();
    var matches = filterProviders();
    lastMatches = matches;
    var empty = document.getElementById("no-state-results");
    var place = document.getElementById("result-place");
    var more = document.getElementById("load-more");

    var slice = matches.slice(0, shown);
    stack.innerHTML = slice.map(cardHtml).join("");

    if (place) place.innerHTML = summaryText(matches.length, query, state, activePerson);

    if (empty) {
      empty.hidden = matches.length > 0;
      empty.textContent = activePerson
        ? "No one by that name matches this search. Try another spelling, a different category, or All Nigeria."
        : "No providers match this search. Try another category or choose All Nigeria.";
    }

    if (more) {
      more.hidden = slice.length >= matches.length;
      more.textContent = "Show more people (" + (matches.length - slice.length) + " remaining)";
    }
  }

  function syncUrl() {
    var params = new URLSearchParams();
    var query = currentQuery();
    var state = currentState();
    if (query) params.set("q", query);
    if (activePerson) params.set("who", activePerson);
    if (state) params.set("location", state);
    var next = "services.html" + (params.toString() ? "?" + params.toString() : "");
    if (window.history && window.history.replaceState) {
      window.history.replaceState({}, "", next);
    }
  }

  function onFilterChange(event) {
    var target = event && event.target;
    if (target) {
      if (target.matches("select[data-nigeria-categories], input[name='cat'], input[name='m-cat']")) {
        var matchedCat = window.VH_matchCategory(target.value);
        activeQuery = matchedCat ? matchedCat.label : target.value;
      }
      if (target.matches("select[data-nigeria-states], input[name='loc'], input[name='m-loc']")) {
        activeState = window.VH_canonicalState(target.value);
      }
      if (target.matches("input[name='who']")) {
        activePerson = target.value.trim();
      }
    }
    shown = PAGE;
    setControls(activeQuery, activeState, activePerson);
    syncUrl();
    render();
  }

  var REVIEWERS = [
    { name: "Tolu Adebayo", initials: "TA", avatar: "av-4" },
    { name: "Chiamaka Okonkwo", initials: "CO", avatar: "av-2" },
    { name: "Ibrahim Eze", initials: "IE", avatar: "av-3" },
    { name: "Funke Balogun", initials: "FB", avatar: "av-6" }
  ];

  function setText(idName, text) {
    var el = document.getElementById(idName);
    if (el) el.textContent = text;
  }

  function demoReviews(person) {
    var jobs = person.jobs || [];
    var city = person.city;
    var notes = [
      "Came to " + city + " for " + (jobs[0] || person.category).toLowerCase() + ". Explained the work clearly and finished the same day.",
      "Hired for " + (jobs[1] || person.category).toLowerCase() + ". Timeline was realistic and the finishing was neat. Would hire again.",
      "Good work in " + city + ". Arrived a bit later than scheduled because of traffic, but communicated throughout.",
      "Fair price for " + (jobs[2] || person.role).toLowerCase() + " and we have had no issues since."
    ];
    var dates = ["12 Jul 2026", "3 Jun 2026", "18 May 2026", "2 Apr 2026"];
    var datetimes = ["2026-07-12", "2026-06-03", "2026-05-18", "2026-04-02"];
    return REVIEWERS.map(function (who, i) {
      var mark = person.rating >= 4.8 || i !== 2 ? "★★★★★" : "★★★★☆";
      return (
        '<article class="review">' +
          '<div class="review-head">' +
            '<div class="avatar avatar-sm ' + who.avatar + '">' + escapeHtml(who.initials) + "</div>" +
            "<div><h3>" + escapeHtml(who.name) + '</h3><p class="stars" style="margin:0;font-size:0.8rem;">' + mark + "</p></div>" +
            '<time datetime="' + datetimes[i] + '">' + dates[i] + "</time>" +
          "</div>" +
          "<p>" + escapeHtml(notes[i]) + "</p>" +
        "</article>"
      );
    }).join("");
  }

  function ratingBarHtml(rating) {
    var five = rating >= 4.8 ? 86 : rating >= 4.6 ? 72 : 58;
    var four = rating >= 4.8 ? 10 : 18;
    var three = Math.max(0, 100 - five - four - 4);
    var two = 3;
    var one = Math.max(0, 100 - five - four - three - two);
    function row(label, pct) {
      return '<div class="rating-bar"><span>' + label + '</span><div class="bar-track"><div class="bar-fill" style="width:' + pct + '%"></div></div><span>' + pct + "%</span></div>";
    }
    return row("5 star", five) + row("4 star", four) + row("3 star", three) + row("2 star", two) + row("1 star", one);
  }

  function fillProfile() {
    if (!document.getElementById("profile-name") || !window.VH_PROVIDERS) return;
    var id = window.VH_queryParam("id") || "featured-adekunle";
    var person = window.VH_getProvider ? window.VH_getProvider(id) : null;
    if (!person) {
      setText("profile-name", "Provider not found");
      setText("profile-meta", "This demo listing is not available. Go back to Find Services to choose another provider.");
      return;
    }

    document.title = (person.isFactoryMd ? person.name : person.business) + " — Verify Hub";
    var crumb = document.getElementById("profile-crumb");
    if (crumb) {
      crumb.innerHTML = '<a href="services.html?q=' + encodeURIComponent(person.category) + '">Find Services</a> / ' + escapeHtml(person.category) + " / " + escapeHtml(person.city);
    }
    var isDpan = person.company === "DPAN" || person.isFactoryMd || person.categoryId === "peugeot";
    var metaRole = person.isFactoryMd
      ? ("Managing Director, DPAN · " + person.city + ", " + person.state + " · " + person.years + " years experience")
      : isDpan && person.isMd
        ? ("MD, DPAN " + person.city + " · " + person.state + " · " + person.years + " years experience")
        : isDpan
          ? (person.role + " · DPAN " + person.city + ", " + person.state + " · " + person.years + " years experience")
          : person.isMd
            ? ("MD of " + person.city + " · " + person.category + " · " + person.city + ", " + person.state + " · " + person.years + " years experience")
            : (person.role + " · " + person.city + ", " + person.state + " · " + person.years + " years experience");
    setText("profile-name", person.isFactoryMd ? person.name : person.business);
    setText("profile-meta", metaRole);
    setText("profile-stars", stars(person.rating));
    setText("profile-rating", ratingLabel(person.rating));
    setText("profile-reviews", person.reviews + " reviews");
    setText("profile-score", ratingLabel(person.rating));
    setText("profile-reviews-meta", person.reviews + " reviews · last 12 months");
    setText("profile-about", person.isFactoryMd
      ? (person.name + " is the Managing Director of DPAN, based in " + person.city + ", " + person.state + ". " + person.blurb)
      : (person.business + " is a " + person.role.toLowerCase() + " based in " + person.city + ", " + person.state + ". " + person.blurb + " This is a fictional demo profile."));
    setText("profile-price", "Starting from " + window.VH_money(person.price));

    var vh = document.getElementById("profile-vh-badge");
    if (vh) vh.hidden = !person.verified;

    var badgeRow = document.getElementById("profile-badges");
    if (badgeRow) {
      var checks = "";
      if (person.identity) checks += '<span class="badge badge-verified badge-check">Identity Verified</span>';
      if (person.phone) checks += '<span class="badge badge-verified badge-check">Phone Verified</span>';
      if (person.businessCheck) checks += '<span class="badge badge-info badge-check">Business Verified</span>';
      if (person.professional) checks += '<span class="badge badge-gold badge-check">Professional Verified</span>';
      badgeRow.innerHTML = checks;
    }

    var avatar = document.getElementById("profile-avatar");
    if (avatar) {
      avatar.removeAttribute("style");
      if (person.photo) {
        avatar.className = "avatar avatar-xl avatar-ring";
        avatar.innerHTML = '<img src="' + escapeHtml(person.photo) + '" alt="Portrait of ' + escapeHtml(person.name) + '"' + (person.photoFocus === "suit" ? ' class="photo-suit"' : "") + ">";
      } else {
        avatar.className = "avatar avatar-xl " + person.avatar;
        avatar.textContent = person.initials;
      }
    }

    var jobs = document.getElementById("profile-jobs");
    if (jobs) {
      jobs.innerHTML = person.jobs.map(function (job, i) {
        var cost = person.price + i * 4000;
        return '<div class="service-row"><span>' + escapeHtml(job) + "</span><strong>From " + window.VH_money(cost) + "</strong></div>";
      }).join("");
    }

    var gallery = document.getElementById("profile-gallery");
    var galleryPanel = gallery && gallery.closest("article.panel");
    var noMedia = /gachi/i.test(person.last || "") || person.id === "featured-peugeot-md";
    if (galleryPanel) galleryPanel.hidden = !!noMedia;
    if (gallery && !noMedia) {
      var cities = (window.VH_STATE_CITIES && window.VH_STATE_CITIES[person.state]) || [person.city];
      gallery.querySelectorAll(".shot").forEach(function (shot, i) {
        var job = person.jobs[i % person.jobs.length] || person.category;
        var place = cities[i % cities.length];
        var caption = shot.querySelector("span");
        var image = shot.querySelector("img");
        if (caption) caption.textContent = job + " · " + place;
        if (image) image.alt = job + " in " + place;
      });
    } else if (gallery && noMedia) {
      gallery.querySelectorAll("img").forEach(function (image) {
        image.removeAttribute("src");
        image.alt = "";
      });
    }

    var bars = document.getElementById("profile-rating-bars");
    if (bars) bars.innerHTML = ratingBarHtml(person.rating);

    var reviewList = document.getElementById("profile-review-list");
    if (reviewList) reviewList.innerHTML = demoReviews(person);

    var areas = document.getElementById("profile-areas");
    if (areas) {
      var areaCities = (window.VH_STATE_CITIES && window.VH_STATE_CITIES[person.state]) || [person.city];
      areas.innerHTML = areaCities.map(function (city) {
        return '<span class="chip">' + escapeHtml(city) + "</span>";
      }).join("") + '<span class="chip">' + escapeHtml(person.state) + "</span>";
    }

    var verify = document.getElementById("profile-verify-list");
    if (verify) {
      function line(ok, label) {
        return '<div class="verify-line"><span class="' + (ok ? "ok" : "muted") + '">' + (ok ? "✓" : "–") + "</span> " + label + "</div>";
      }
      verify.innerHTML =
        line(person.identity, "Identity Verified") +
        line(person.phone, "Phone Verified") +
        line(person.businessCheck, "Business Verified") +
        line(person.professional, "Professional Information Verified");
    }

    var jobField = document.getElementById("job");
    if (jobField && !jobField.value) {
      jobField.placeholder = "Describe the " + person.category.toLowerCase() + " job, location, and preferred time";
    }

    var contacts = document.getElementById("profile-contacts");
    if (contacts && person.contact) {
      var info = person.contact;
      var ig = String(info.instagram || "").replace(/^@/, "");
      var xh = String(info.x || "").replace(/^@/, "");
      var tel = "tel:+" + String(info.whatsapp || "").replace(/\D/g, "");
      function row(label, value, href) {
        var body = href
          ? '<a href="' + escapeHtml(href) + '">' + escapeHtml(value) + "</a>"
          : escapeHtml(value);
        return '<div class="contact-row"><span class="contact-label">' + label + "</span><strong>" + body + "</strong></div>";
      }
      contacts.innerHTML =
        row("Phone", info.phone, tel) +
        row("WhatsApp", info.phone, "https://wa.me/" + encodeURIComponent(info.whatsapp)) +
        row("Email", info.email, "mailto:" + info.email) +
        row("Instagram", info.instagram, "https://instagram.com/" + encodeURIComponent(ig)) +
        row("Snapchat", info.snapchat, "https://www.snapchat.com/add/" + encodeURIComponent(info.snapchat)) +
        row("X", info.x, "https://x.com/" + encodeURIComponent(xh));
      var actions = document.getElementById("profile-contact-actions");
      if (actions) {
        actions.innerHTML =
          '<a class="btn btn-accent btn-sm" href="' + escapeHtml(tel) + '">Call</a>' +
          '<a class="btn btn-primary btn-sm" href="https://wa.me/' + encodeURIComponent(info.whatsapp) + '">WhatsApp</a>' +
          '<a class="btn btn-secondary btn-sm" href="mailto:' + escapeHtml(info.email) + '">Email</a>';
      }
    }
  }

  document.querySelectorAll("select[data-nigeria-categories]").forEach(fillCategorySelect);
  document.querySelectorAll("[data-nigeria-category-radios]").forEach(fillCategoryRadios);

  if (document.getElementById("results-stack")) {
    var startQuery = window.VH_queryParam("q") || window.VH_queryParam("category") || "";
    var startWho = window.VH_queryParam("who") || window.VH_queryParam("person") || "";
    var startState = window.VH_canonicalState(window.VH_queryParam("location"));
    var parsed = parseJobAndName(startQuery, startWho);
    setControls(parsed.category ? parsed.category.label : startQuery, startState, parsed.person);
    shown = PAGE;
    render();

    document.addEventListener("change", function (event) {
      var target = event.target;
      if (!target) return;
      if (target.matches("select[data-nigeria-categories], select[data-nigeria-states], input[name='cat'], input[name='m-cat'], input[name='loc'], input[name='m-loc'], input[name='who']")) {
        onFilterChange(event);
      }
    });
    document.addEventListener("input", function (event) {
      var target = event.target;
      if (!target || !target.matches("input[name='who']")) return;
      onFilterChange(event);
    });

    var moreBtn = document.getElementById("load-more");
    if (moreBtn) {
      moreBtn.addEventListener("click", function () {
        shown += PAGE;
        render();
      });
    }
  }

  fillProfile();
})();
