from cosine import cosine

print(cosine([3, 4], [6, 8]))  # same direction, twice as long
print(cosine([3, 4], [4, 3]))  # almost the same direction
print(cosine([3, 4], [-4, 3]))  # a right angle
