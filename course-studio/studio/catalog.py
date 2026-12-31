"""The courses and lessons, and the order in which they become videos."""
import json
from dataclasses import dataclass

COLLECTION_2027 = "master-2027"


@dataclass(frozen=True)
class Episode:
    course: dict
    lesson: dict
    format: str
    promo: bool = False  # a short promo of the whole course, without the lesson

    @property
    def id(self):
        return f"{self.course['id'] + '-promo' if self.promo else self.lesson['id']}-{self.format}"

    @property
    def name(self):
        return "Short promo of the course" if self.promo else self.lesson["title"]


def load_courses(settings):
    courses = json.loads(settings.catalog.read_text(encoding="utf-8"))["courses"]
    if settings.courses == "2027":
        courses = [course for course in courses if course["collection"] == COLLECTION_2027]
    return [course for course in courses if course["lessons"]]


def short_title(course):
    return course["title"].split(":")[0].split(" — ")[0].strip()


def episodes(settings):
    """Every video the studio can make, in order.

    The 2027 courses go first. Courses take turns, so neighbouring videos are
    about different subjects: lesson 1 of each course, then a short promo of each
    course, then lesson 2, and so on.
    """
    courses = load_courses(settings)
    groups = [[c for c in courses if c["collection"] == COLLECTION_2027],
              [c for c in courses if c["collection"] != COLLECTION_2027]]
    ordered = []
    for group in groups:
        for index in range(max((len(c["lessons"]) for c in group), default=0)):
            for course in group:
                if index < len(course["lessons"]):
                    ordered += [Episode(course, course["lessons"][index], fmt) for fmt in settings.formats]
            if index == 0 and settings.promos:
                ordered += [Episode(course, course["lessons"][0], fmt, promo=True) for course in group for fmt in settings.formats]
    return ordered
