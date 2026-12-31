"""Writes the narration for one lesson.

Every fact comes from the course itself, so nothing here can promise income or
quote a price. Scenes:

  hook     a real-life question from the lesson, over the home page
  find     scroll to the course and open it
  course   what the course is for
  outline  scroll the list of lessons
  teach    the lesson, one takeaway for each paragraph
  answer   the choices, a 3-2-1 countdown, then the best one and why
  close    what the full course adds, and where to find it

A short promo leaves out `teach` and `answer`.
"""
import re

from .catalog import COLLECTION_2027, short_title

ABBREVIATIONS = r"(?<!\be\.g)(?<!\bi\.e)(?<!\betc)(?<!\bvs)(?<!\bMr)(?<!\bMrs)(?<!\bDr)(?<!\bNo)(?<!\bU\.S)"
SENTENCE_END = re.compile(ABBREVIATIONS + r"(?<=[.!?])[\"'”’)]*\s+(?=[\"'“‘(]?[A-Z0-9₦$])")


def sentences(text):
    parts, start = [], 0
    for match in SENTENCE_END.finditer(text):
        # Keep a closing quote or bracket with the sentence it ends.
        closing = match.group().rstrip()
        parts.append(text[start:match.start()] + closing)
        start = match.end()
    parts.append(text[start:])
    return [part.strip() for part in parts if part.strip()]


def _end(text):
    return text if text[-1:] in ".!?" else f"{text}."


def _count(number, word):
    return f"{number} {word}" if number == 1 else f"{number} {word}s"


HOOKS = ("Here is a real decision you may face.", "Quick question. What would you do?",
         "Let us test your judgement.", "One short lesson. One useful skill.")
QUIZ_HOOKS = ("Can you answer this one?", "Quick question before we start.",
              "One short lesson. One useful skill.", "Let us test what you know.")


LONGEST_OPENING = 180
COUNTDOWN = 2.6  # seconds


def write(course, lesson, presented_by="", promo=False):
    """Return ordered lines: dicts with `scene`, `text` and, where useful, `mark`.

    `mark` tells the recorder what to reveal when the line starts. Lines with an
    `order` are optional teaching: they are added lowest first until the video
    is long enough, and always read in their written order.
    """
    title = short_title(course)
    is_2027 = course["collection"] == COLLECTION_2027
    puzzle = lesson["challenge"]
    seed = sum(map(ord, lesson["id"]))
    lines = []

    def say(scene, text, **extra):
        lines.extend({"scene": scene, "text": part, **extra} for part in sentences(text))

    say("hook", (HOOKS if is_2027 else QUIZ_HOOKS)[seed % 4])
    say("hook", _end(puzzle["question"]), mark="question")
    say("hook", "The answer is inside this course." if promo else "Keep your answer in mind.")

    say("find", "This is ddei.online, the home of Destiny Skills Bridge.")
    say("find", f"Let us open the course: {_end(title)}", mark="open")

    say("course", _end(sentences(course["description"])[0]))
    say("outline", f"It has {_count(course['lessonCount'], 'lesson')}, about {course['hours']} hours, at your own pace.")

    if promo:
        _close(say, course, title, is_2027, presented_by)
        return lines

    say("teach", f"Here is a taste of module {lesson['module']}: {_end(lesson['title'])}", mark="title")
    # Take the opening of every paragraph first, then go deeper in turn. Each
    # paragraph is only ever cut from its end, so no sentence loses its context.
    for p, text in enumerate(lesson["body"]):
        paragraph = sentences(text)
        if len(paragraph[0]) > LONGEST_OPENING and p < len(lesson["takeaways"]):
            paragraph = [_end(lesson["takeaways"][p])]  # too long to follow by ear, so say the summary on screen
        for s, text in enumerate(paragraph):
            lines.append({"scene": "teach", "text": text, "mark": f"point{p}", "order": s * 10 + p})

    say("answer", "Now, let us go back to our question.", mark="choices")
    for index, choice in enumerate(puzzle["choices"]):
        lines.append({"scene": "answer", "text": _end(f"{'ABCDEF'[index]}: {choice}"), "mark": f"choice{index}"})
    say("answer", "You have three seconds. Choose now!", mark="think")
    # `wait` leaves a silence before the line, here for the 3-2-1 countdown.
    say("answer", f"The best answer is {'ABCDEF'[puzzle['best']]}.", mark="best", wait=COUNTDOWN)
    if puzzle["why"]:
        say("answer", _end(puzzle["why"]), mark="best")

    _close(say, course, title, is_2027, presented_by)
    return lines


def _close(say, course, title, is_2027, presented_by):
    if is_2027:
        say("close", "The full course gives you worked examples, tasks with AI feedback, a final project and a certificate.", mark="close")
    else:
        extra = " and a certificate" if course["certified"] else ""
        say("close", f"The full course continues from here, with a quiz in every module{extra}.", mark="close")
    say("close", f"Visit ddei.online. Choose {_end(title)}", mark="link")
    if presented_by:
        say("close", f"Presented by {_end(presented_by)}", mark="credit")


# ---------------------------------------------------------------- pronunciation

SAY_AS_WORDS = {
    "AI": "AI", "NAFDAC": "naf dack", "NIST": "nist", "PIN": "pin", "PINS": "pins", "SIM": "sim", "SIMS": "sims", "RAG": "rag",
    "AIDA": "eye-eeda", "PARA": "para", "PAS": "pass", "CRAAP": "crap", "ROAS": "roh-azz", "OWASP": "oh-wasp",
    "DAO": "dow", "DAOS": "dows", "DALL": "dall", "ARCON": "ar-con", "CAKE": "cake", "MITRE": "mighter", "UNICEF": "unicef",
    "README": "read me", "JSON": "jay-son", "ASCII": "ass-key", "EPUB": "ee-pub", "EPUBS": "ee-pubs", "COUNTIF": "count if",
    "SUMIF": "sum if", "XLOOKUP": "x lookup", "VLOOKUP": "v lookup", "AVERAGE": "average", "SUM": "sum", "DMARC": "dee-mark",
    "DKIM": "dee-kim", "GHOST": "ghost", "HEX": "hex", "DOM": "dom", "SQL": "sequel", "ZKML": "Z K M L", "REST": "rest", "UTM": "U T M",
    # Written in capitals only for emphasis.
    **{word: word.lower() for word in (
        "NOT ONLY BEFORE AND YOUR OPTION CHECK DRAFT REFINED SUMMARY BEAT ALL IS HARDEST APPEND THEN GET POST IF DO HINT IGNORE "
        "CONCEPT HIGH ONE HALO CALL FAILS REAL OUTCOME NEVER FINAL VS").split()},
}
# Nigerian words the voices get wrong, respelled by sound.
NAMES = {
    "Naira": "Nyrah", "naira": "nyrah", "Tunde": "Toonday", "Aba": "Ahba", "Ikeja": "eekayja", "Ibadan": "eebahdahn",
    "Balogun": "bahlohgoon", "Onitsha": "Ohneecha", "Hausa": "howsah", "Musa": "Moosa", "Tolu": "Tohloo", "Naija": "nyjah",
}
NAME_PATTERN = re.compile(rf"\b({'|'.join(NAMES)})\b")
SYMBOLS = (("×", " times "), ("÷", " divided by "), ("−", " minus "), ("≈", " is about "), ("→", ", then "), ("=", " equals "),
           ("+", " plus "), ("&", " and "), ("%", " percent"), ("—", ", "), ("–", " to "), ("·", ", "), ("…", "."), ("~", "about "), ("_", " "))


def _acronym(match, respell=True):
    word = match.group()
    key = word.upper()
    if key in SAY_AS_WORDS:
        return SAY_AS_WORDS[key]
    plural = word.endswith("s")
    # A lone "A" would be read as the article, as in "a book".
    letters = " ".join("eigh" if letter == "A" and respell else letter for letter in (word[:-1] if plural else word))
    return f"{letters}'s" if plural else letters


def spoken(text, respell=True):
    """The same sentence, written the way it should be read aloud.

    `respell` helps voices that do not know Nigerian names. A copied Nigerian
    voice reads them correctly as they are written.
    """
    text = re.sub(r"\bddei\.online\b", "DDEI dot online", text, flags=re.I)
    text = re.sub(r"([₦¥])\s?([\d,.]*\d)( (?:thousand|million|billion))?",
                  lambda m: f"{m[2]}{m[3] or ''} {'naira' if m[1] == '₦' else 'yuan'}", text)
    text = re.sub(r"\$\s?([\d,.]*\d)( (?:thousand|million|billion))?", r"\1\2 dollars", text)
    text = re.sub(r"(\d)\s?[–−-]\s?(\d)", r"\1 to \2", text)
    text = text.replace("SaaS", "sass").replace("WhatsApp", "Whats App")
    text = re.sub(r"\b([Dd])eepfake", r"\1eep fake", text)
    text = re.sub(r"\b(\w+)/(\w+)\b", r"\1 or \2", text)
    text = re.sub(r"\b[A-Z][A-Z0-9]+s?\b", lambda m: _acronym(m, respell), text)
    if respell:
        text = NAME_PATTERN.sub(lambda m: NAMES[m[1]], text)
    for symbol, word in SYMBOLS:
        text = text.replace(symbol, word)
    text = re.sub(r"\b([A-F]):", r"\1.", text)
    return re.sub(r"\s+([,.])", r"\1", re.sub(r"\s+", " ", text)).strip()
