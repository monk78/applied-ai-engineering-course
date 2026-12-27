from assistant.security import Person

# Later, the names and teams come from the login. For today, a list is enough.
PEOPLE = {
    "Jonas": Person("Jonas", ["everybody", "sleep-lab"]),
    "Maria": Person("Maria", ["everybody", "sleep-lab", "management"]),
    "Lena": Person("Lena", ["everybody"]),
}
