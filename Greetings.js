const data = [
  { slug: "happy_birthday", name: ["Sony", "sajani", "riya"], date: "2026-1-9" }, 
  { slug: "mothers_day", date: "1-12-2026" },
  { slug: "new_year", date: "1-1-2027" }
];

function greet(cb, date) {
const id =setInterval(() => {
    cb(date)
    clearInterval(id);
  }, 10000);
}

function greetingOperation(date) {
  const istoday = data.filter((item) => item.date == date);

  istoday.forEach((element) => {
    if (element.slug === "happy_birthday") {
      element.name.forEach((person) => {
        console.log(`Happy Birthday ${person}`);
      });
    } else if (element.slug === "mothers_day") {
      console.log("Happy Mothers day");
    } else if (element.slug === "new_year") {
      console.log("Happy New Year");
    }
  });
}

greet(greetingOperation, "1-12-2026");