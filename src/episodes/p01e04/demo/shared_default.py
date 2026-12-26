def add_topic(topic, topics=[]):
    topics.append(topic)
    return topics

print(add_topic("nlp"))
print(add_topic("vision"))
