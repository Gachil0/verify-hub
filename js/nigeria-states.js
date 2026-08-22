(function () {
  var STATES = [
    "Abia", "Adamawa", "Akwa Ibom", "Anambra", "Bauchi", "Bayelsa", "Benue", "Borno",
    "Cross River", "Delta", "Ebonyi", "Edo", "Ekiti", "Enugu", "Gombe", "Imo",
    "Jigawa", "Kaduna", "Kano", "Katsina", "Kebbi", "Kogi", "Kwara", "Lagos",
    "Nasarawa", "Niger", "Ogun", "Ondo", "Osun", "Oyo", "Plateau", "Rivers",
    "Sokoto", "Taraba", "Yobe", "Zamfara", "FCT (Abuja)"
  ];

  function queryParam(name) {
    try {
      return (new URLSearchParams(window.location.search).get(name) || "").trim();
    } catch (e) {
      return "";
    }
  }

  function canonicalState(text) {
    var q = (text || "").toLowerCase().replace(/\s+/g, " ").trim();
    if (!q || q === "all nigeria" || q === "anywhere in nigeria" || q === "nigeria") return "";
    if (/\babuja\b|\bfct\b/.test(q)) return "FCT (Abuja)";
    var i;
    for (i = 0; i < STATES.length; i++) {
      if (STATES[i].toLowerCase() === q) return STATES[i];
    }
    for (i = 0; i < STATES.length; i++) {
      if (STATES[i] === "FCT (Abuja)") continue;
      if (q.indexOf(STATES[i].toLowerCase()) !== -1) return STATES[i];
    }
    return "";
  }

  function fillSelect(select) {
    if (select.options.length > 1) return;
    var placeholder = select.getAttribute("data-placeholder");
    var selected = select.getAttribute("data-selected") || canonicalState(queryParam("location") || queryParam("state"));
    if (placeholder) {
      var first = document.createElement("option");
      first.value = "";
      first.textContent = placeholder;
      select.appendChild(first);
    }
    STATES.forEach(function (state) {
      var option = document.createElement("option");
      option.value = state;
      option.textContent = state;
      if (state === selected) option.selected = true;
      select.appendChild(option);
    });
  }

  function fillRadios(container) {
    if (container.getAttribute("data-filled") === "true") return;
    container.setAttribute("data-filled", "true");
    var name = container.getAttribute("data-name") || "loc";
    var checked = container.getAttribute("data-checked");
    if (checked === null) checked = canonicalState(queryParam("location"));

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

    addRadio("", "All Nigeria");
    STATES.forEach(function (state) {
      addRadio(state, state);
    });
  }

  document.querySelectorAll("select[data-nigeria-states]").forEach(fillSelect);
  document.querySelectorAll("[data-nigeria-state-radios]").forEach(fillRadios);

  window.VH_STATES = STATES;
  window.VH_canonicalState = canonicalState;
  window.VH_queryParam = queryParam;
})();
