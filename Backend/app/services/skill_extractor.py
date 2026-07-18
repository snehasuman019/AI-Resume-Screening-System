import re


def extract_skills(text):

    predefined_skills = [
        "Python",
        "Java",
        "C++",
        "C",
        "SQL",
        "HTML",
        "CSS",
        "JavaScript",
        "Docker",
        "Jenkins",
        "Git",
        "GitHub",
        "AWS",
        "Azure",
        "MongoDB",
        "MySQL",
        "Machine Learning",
        "Deep Learning",
        "FastAPI",
        "Flask",
        "React",
        "Kubernetes",
        "Pandas",
        "NumPy",
        "Scikit-Learn"
    ]

    found_skills = []

    # Remove extra spaces/newlines
    text = re.sub(r"\s+", " ", text)

    for skill in predefined_skills:

        # Special handling for C language
        if skill == "C":

            # Match only standalone C language
            if re.search(r"(?<![A-Za-z0-9])C(?![A-Za-z0-9+#])", text):
                found_skills.append("C")

            continue

        # Handle C++
        elif skill == "C++":

            if re.search(r"\bC\+\+\b", text, re.IGNORECASE):
                found_skills.append("C++")

            continue

        # Handle skills containing spaces or hyphens
        elif " " in skill or "-" in skill:

            pattern = re.escape(skill)

        else:

            pattern = r"\b" + re.escape(skill) + r"\b"

        if re.search(pattern, text, re.IGNORECASE):
            found_skills.append(skill)

    return sorted(list(set(found_skills)))