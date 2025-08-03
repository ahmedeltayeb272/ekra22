// === بداية: تعريف المدن (زى ما عندك) ===
const cities = [
  { name: "القاهرة", country: "EG", lat: 30.0444, lon: 31.2357 },
  { name: "الجيزة", country: "EG", lat: 30.0131, lon: 31.2089 },
  { name: "الإسكندرية", country: "EG", lat: 31.2001, lon: 29.9187 },
  { name: "بورسعيد", country: "EG", lat: 31.2653, lon: 32.3019 },
  { name: "السويس", country: "EG", lat: 29.9668, lon: 32.5498 },
  { name: "المنصورة", country: "EG", lat: 31.0364, lon: 31.3807 },
  { name: "طنطا", country: "EG", lat: 30.7865, lon: 31.0019 },
  { name: "الزقازيق", country: "EG", lat: 30.5877, lon: 31.502 },
  { name: "دمنهور", country: "EG", lat: 31.0341, lon: 30.4682 },
  { name: "دمياط", country: "EG", lat: 31.4165, lon: 31.8133 },
  { name: "كفر الشيخ", country: "EG", lat: 31.1118, lon: 30.9394 },
  { name: "بنها", country: "EG", lat: 30.4662, lon: 31.1842 },
  { name: "شبين الكوم", country: "EG", lat: 30.5546, lon: 31.0103 },
  { name: "الفيوم", country: "EG", lat: 29.3084, lon: 30.8428 },
  { name: "بني سويف", country: "EG", lat: 29.0731, lon: 31.0979 },
  { name: "المنيا", country: "EG", lat: 28.1099, lon: 30.7503 },
  { name: "أسيوط", country: "EG", lat: 27.1809, lon: 31.1837 },
  { name: "سوهاج", country: "EG", lat: 26.556, lon: 31.6948 },
  { name: "ساقلتة", country: "EG", lat: 26.6194, lon: 31.8756 },
  { name: "قنا", country: "EG", lat: 26.1551, lon: 32.716 },
  { name: "الأقصر", country: "EG", lat: 25.6872, lon: 32.6396 },
  { name: "أسوان", country: "EG", lat: 24.0889, lon: 32.8998 },
  { name: "العريش", country: "EG", lat: 31.131, lon: 33.7984 },
  { name: "الفيوم الجديدة", country: "EG", lat: 29.3037, lon: 30.8428 },
  { name: "مطروح", country: "EG", lat: 31.3543, lon: 27.2373 },
  { name: "الوادي الجديد", country: "EG", lat: 25.4473, lon: 30.5467 },
  { name: "البحر الأحمر", country: "EG", lat: 27.2579, lon: 33.8116 },
  { name: "جنوب سيناء", country: "EG", lat: 28.1099, lon: 34.329 },
  { name: "شمال سيناء", country: "EG", lat: 31.2625, lon: 33.8011 },
];

// === إضافة: قائمة دول عربية مع إحداثيات العاصمة ===
const countries = [
  { name: "مصر", code: "EG", lat: 30.0444, lon: 31.2357 },
  { name: "السعودية", code: "SA", lat: 24.7136, lon: 46.6753 },
  { name: "الإمارات", code: "AE", lat: 24.4539, lon: 54.3773 },
  { name: "المغرب", code: "MA", lat: 33.5731, lon: -7.5898 },
  { name: "الجزائر", code: "DZ", lat: 36.7538, lon: 3.0588 },
  { name: "تونس", code: "TN", lat: 36.8065, lon: 10.1815 },
  { name: "ليبيا", code: "LY", lat: 32.8872, lon: 13.1913 },
  { name: "الأردن", code: "JO", lat: 31.9454, lon: 35.9284 },
  { name: "لبنان", code: "LB", lat: 33.8938, lon: 35.5018 },
  { name: "سوريا", code: "SY", lat: 33.5138, lon: 36.2765 },
  { name: "العراق", code: "IQ", lat: 33.3152, lon: 44.3661 },
  { name: "الكويت", code: "KW", lat: 29.3759, lon: 47.9774 },
  { name: "قطر", code: "QA", lat: 25.2854, lon: 51.531 },
  { name: "البحرين", code: "BH", lat: 26.0667, lon: 50.5577 },
  { name: "عمان", code: "OM", lat: 23.5859, lon: 58.4059 },
  { name: "اليمن", code: "YE", lat: 15.3694, lon: 44.191 },
  { name: "السودان", code: "SD", lat: 15.5007, lon: 32.5599 },
  { name: "فلسطين", code: "PS", lat: 31.9522, lon: 35.2332 },
  { name: "موريتانيا", code: "MR", lat: 18.0735, lon: -15.9582 },
  { name: "الصومال", code: "SO", lat: 2.0469, lon: 45.3182 },
  { name: "جيبوتي", code: "DJ", lat: 11.5721, lon: 43.1456 },
  { name: "جزر القمر", code: "KM", lat: -11.7172, lon: 43.2473 },
];

// === عناصر الواجهة ===
const citySelect = document.getElementById("citySelect");
const searchInput = document.getElementById("searchInput");

let suggestionBox = null;
let latestTimings = null; // هنخزن أوقات الصلاة الحالية

// تعبئة المدن
function populateCities() {
  if (!citySelect) return;
  citySelect.innerHTML = "";
  cities.forEach((city) => {
    const option = document.createElement("option");
    option.value = `${city.lat},${city.lon}`;
    option.textContent = city.name;
    citySelect.appendChild(option);
  });
}

// تحويل وقت "HH:MM" من 24 ساعة لـ 12 ساعة مع AM/PM
function to12Hour(time24) {
  if (!time24) return "";
  const [hourStr, minute] = time24.split(":");
  let hour = parseInt(hourStr, 10);
  const ampm = hour >= 12 ? "PM" : "AM";
  hour = hour % 12;
  if (hour === 0) hour = 12;
  return `${hour.toString().padStart(2, "0")}:${minute} ${ampm}`;
}

// حساب الصلاة القادمة ووقت المتبقي
function getNextPrayer(timings) {
  const now = new Date();
  // نعمل قائمة بالصلاة ووقتها اليوم بناءً على التوقيت الحالي
  const order = ["Fajr", "Dhuhr", "Asr", "Maghrib", "Isha"];
  for (let i = 0; i < order.length; i++) {
    const name = order[i];
    const timeStr = timings[name]; // شكل "HH:MM"
    const [h, m] = timeStr.split(":").map((v) => parseInt(v, 10));
    const prayerTime = new Date();
    prayerTime.setHours(h);
    prayerTime.setMinutes(m);
    prayerTime.setSeconds(0);
    if (prayerTime > now) {
      // متبقي
      const diffMs = prayerTime - now;
      const diffH = Math.floor(diffMs / (1000 * 60 * 60));
      const diffM = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));
      const diffS = Math.floor((diffMs % (1000 * 60)) / 1000);
      return {
        name,
        remaining: `${diffH}h ${diffM}m ${diffS}s`,
        time: timeStr,
      };
    }
  }
  // لو خلصت كل الصلوات، نرجع الفجر بتاع بكرة (بافتراض إن التوقيت بيتحدث كل يوم)
  return {
    name: "Fajr",
    remaining: "بتتحدث قريبا",
    time: timings["Fajr"],
  };
}

// عرض اقتراحات تحت حقل البحث
function showSuggestions(matches) {
  if (!suggestionBox) {
    suggestionBox = document.createElement("div");
    suggestionBox.style.position = "absolute";
    suggestionBox.style.background = "white";
    suggestionBox.style.border = "1px solid #ccc";
    suggestionBox.style.zIndex = "1000";
    suggestionBox.style.maxHeight = "200px";
    suggestionBox.style.overflowY = "auto";
    suggestionBox.style.width = searchInput.offsetWidth + "px";
    suggestionBox.style.fontSize = "14px";
    suggestionBox.style.boxShadow = "0 2px 8px rgba(0,0,0,0.2)";
    searchInput.parentNode.style.position = "relative";
    searchInput.parentNode.appendChild(suggestionBox);
  }
  suggestionBox.innerHTML = "";
  if (matches.length === 0) {
    const no = document.createElement("div");
    no.textContent = " لا يوجد نتائج";
    no.style.padding = "6px";
    suggestionBox.appendChild(no);
    return;
  }
  matches.forEach((item) => {
    const div = document.createElement("div");
    div.style.padding = "6px";
    div.style.cursor = "pointer";
    div.textContent = item.display;
    div.addEventListener("mousedown", (e) => {
      e.preventDefault();
      handleSelection(item);
      hideSuggestions();
    });
    suggestionBox.appendChild(div);
  });
}

function hideSuggestions() {
  if (suggestionBox) suggestionBox.innerHTML = "";
}

// معالجة اختيار اقتراح
function handleSelection(item) {
  if (item.type === "city") {
    citySelect.value = `${item.lat},${item.lon}`;
    getPrayerTimes(item.lat, item.lon);
  } else if (item.type === "country") {
    if (item.code === "EG") {
      const cairo = cities.find((c) => c.name === "القاهرة");
      if (cairo) {
        citySelect.value = `${cairo.lat},${cairo.lon}`;
        getPrayerTimes(cairo.lat, cairo.lon);
        return;
      }
    }
    citySelect.value = `${item.lat},${item.lon}`;
    getPrayerTimes(item.lat, item.lon);
  }
}

// حدث على input
searchInput.addEventListener("input", function () {
  const query = this.value.trim().toLowerCase();
  if (!query) {
    hideSuggestions();
    return;
  }
  const cityMatches = cities
    .filter((c) => c.name.toLowerCase().includes(query))
    .map((c) => ({ type: "city", display: c.name, lat: c.lat, lon: c.lon }));
  const countryMatches = countries
    .filter((c) => c.name.toLowerCase().includes(query))
    .map((c) => ({
      type: "country",
      display: c.name,
      lat: c.lat,
      lon: c.lon,
      code: c.code,
    }));
  const combined = [...cityMatches, ...countryMatches];
  showSuggestions(combined);
});

document.addEventListener("click", (e) => {
  if (
    suggestionBox &&
    !searchInput.contains(e.target) &&
    !suggestionBox.contains(e.target)
  ) {
    hideSuggestions();
  }
});

citySelect.addEventListener("change", function () {
  const [lat, lon] = this.value.split(",");
  getPrayerTimes(lat, lon);
});

// ساعة حية 12 ساعة
function startClock12() {
  const elId = "currentTime";
  let el = document.getElementById(elId);
  if (!el) {
    // لو مش موجود، نضيفه فوق الصندوق الرئيسي
    el = document.createElement("div");
    el.id = elId;
    el.style.textAlign = "center";
    el.style.fontSize = "1.1rem";
    el.style.fontWeight = "600";
    el.style.marginBottom = "8px";
    const container = document.querySelector(".container");
    if (container) container.prepend(el);
  }
  function update() {
    const now = new Date();
    let hours = now.getHours();
    const minutes = now.getMinutes();
    const seconds = now.getSeconds();
    const ampm = hours >= 12 ? "PM" : "AM";
    hours = hours % 12;
    if (hours === 0) hours = 12;
    const timeStr = `${hours.toString().padStart(2, "0")}:${minutes
      .toString()
      .padStart(2, "0")}:${seconds.toString().padStart(2, "0")} ${ampm}`;
    el.textContent = timeStr;
  }
  update();
  setInterval(update, 1000);
}

// جلب مواقيت الصلاة من API وتحديث العرض + القادمة
function getPrayerTimes(lat, lon) {
  const today = new Date().toISOString().split("T")[0];
  fetch(
    `https://api.aladhan.com/v1/timings/${today}?latitude=${lat}&longitude=${lon}&method=5`
  )
    .then((response) => response.json())
    .then((data) => {
      const timings = data.data.timings;
      latestTimings = timings;

      document.getElementById("fajr").textContent = to12Hour(timings.Fajr);
      document.getElementById("dhuhr").textContent = to12Hour(timings.Dhuhr);
      document.getElementById("asr").textContent = to12Hour(timings.Asr);
      document.getElementById("maghrib").textContent = to12Hour(
        timings.Maghrib
      );
      document.getElementById("isha").textContent = to12Hour(timings.Isha);

      // نجيب الصلاة القادمة
      const next = getNextPrayer(timings);
      // نعرضها فوق أو تحت؛ نعمل صندوق بسيط
      let infoEl = document.getElementById("nextPrayerInfo");
      if (!infoEl) {
        infoEl = document.createElement("div");
        infoEl.id = "nextPrayerInfo";
        infoEl.style.marginTop = "8px";
        infoEl.style.fontWeight = "600";
        infoEl.style.fontSize = "0.95rem";
        const parentCard = document.querySelector(".prayer-times");
        if (parentCard && parentCard.parentNode) {
          parentCard.parentNode.appendChild(infoEl);
        } else {
          document.body.appendChild(infoEl);
        }
      }
      infoEl.textContent = `الصلاة القادمة: ${next.name}  
        
       -  ${next.remaining}`;
    });
}

// تقويم هجري لأسبوع واحد من اليوم، ويغيّر الـ "اليوم المتفعل" كل يوم تلقائي
function generateHijriWeek() {
  const calendarContainer = document.getElementById("hijriCalendar");
  if (!calendarContainer) return;
  calendarContainer.innerHTML = "";

  const today = new Date();

  for (let i = 0; i < 7; i++) {
    const date = new Date();
    date.setDate(today.getDate() + i);

    const formatter = new Intl.DateTimeFormat("ar-SA-u-ca-islamic", {
      weekday: "long",
      day: "numeric",
      month: "long",
    });

    const parts = formatter.formatToParts(date);
    const weekday = parts.find((p) => p.type === "weekday").value;
    const day = parts.find((p) => p.type === "day").value;
    const month = parts.find((p) => p.type === "month").value;

    const dayDiv = document.createElement("div");
    dayDiv.classList.add("day");
    if (i === 0) {
      dayDiv.classList.add("today");
    }

    dayDiv.innerHTML = `<strong>${weekday}</strong><br>${day} ${month}`;
    calendarContainer.appendChild(dayDiv);
  }
}

// تحميل أولي وتشغيل الساعة وتحديث التقويم
populateCities();
generateHijriWeek();
startClock12();
if (cities[0]) {
  getPrayerTimes(cities[0].lat, cities[0].lon);
}

// جدولة تحديث الأسبوع عند بداية كل يوم
function scheduleNextDayUpdate() {
  const now = new Date();
  const nextMidnight = new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate() + 1,
    0,
    0,
    5
  );
  const delay = nextMidnight - now;
  setTimeout(() => {
    generateHijriWeek();
    scheduleNextDayUpdate();
    // بعد ما ييجي يوم جديد لازم نعيد جلب مواقيت الصلاة علشان تتوافق
    if (cities[0]) {
      const [lat, lon] = citySelect.value
        ? citySelect.value.split(",")
        : [cities[0].lat, cities[0].lon];
      getPrayerTimes(lat, lon);
    }
  }, delay);
}
scheduleNextDayUpdate();
