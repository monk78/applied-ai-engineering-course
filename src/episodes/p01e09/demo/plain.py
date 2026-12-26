class Paper:
    def __init__(self, title, pages):
        self.title = title
        self.pages = pages

    def reading_time(self):
        return self.pages * 2
