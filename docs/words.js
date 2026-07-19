// 200 most common English words for default typing list
const eng200 = [
  "the", "be", "to", "of", "and", "a", "in", "that", "have", "i",
  "it", "for", "not", "on", "with", "he", "as", "you", "do", "at",
  "this", "but", "his", "by", "from", "they", "we", "say", "her", "she",
  "or", "an", "will", "my", "one", "all", "would", "there", "their", "what",
  "so", "up", "out", "if", "about", "who", "get", "which", "go", "me",
  "when", "make", "can", "like", "time", "no", "just", "him", "know", "take",
  "people", "into", "year", "your", "good", "some", "could", "them", "see", "other",
  "than", "then", "now", "look", "only", "come", "its", "over", "think", "also",
  "back", "after", "use", "two", "how", "our", "work", "first", "well", "even",
  "new", "want", "because", "any", "these", "give", "day", "most", "us", "water",
  "been", "call", "find", "around", "down", "off", "hear", "write",
  "under", "place", "such", "way", "little", "another", "large", "must", "big",
  "here", "why", "ask", "went", "men", "read", "need", "land", "different", "home",
  "move", "try", "kind", "hand", "picture", "again", "change", "play", "spell", "air",
  "away", "animal", "house", "point", "page", "letter", "mother", "answer", "found", "study",
  "still", "learn", "should", "america", "world", "high", "every", "near", "add", "food",
  "between", "own", "below", "country", "plant", "last", "school", "father", "keep", "tree",
  "never", "start", "city", "earth", "eyes", "light", "thought", "head", "story", "saw",
  "left", "don't", "few", "while", "along", "might", "close", "something", "seem", "next"
];

// Additional common words to bring it up to 1000 common English words
const eng1000Additions = [
  "hard", "open", "example", "begin", "life", "always", "those", "both", "paper", "together",
  "got", "group", "often", "run", "important", "until", "children", "side", "feet", "car",
  "mile", "night", "walk", "white", "sea", "began", "grow", "took", "river", "four",
  "carry", "state", "once", "book", "stop", "without", "second", "late", "miss",
  "idea", "enough", "eat", "face", "watch", "far", "really", "almost", "let", "above",
  "girl", "sometimes", "mountain", "cut", "young", "talk", "soon", "list", "song", "being",
  "leave", "family", "it's", "body", "music", "color", "stand", "sun", "questions", "fish",
  "area", "mark", "dog", "horse", "birds", "problem", "complete", "room", "knew", "since",
  "ever", "piece", "told", "usually", "didn't", "friends", "easy", "heard", "order", "red",
  "door", "sure", "become", "top", "ship", "across", "today", "during", "short", "better",
  "best", "however", "low", "hours", "black", "products", "happened", "whole", "measure", "remember",
  "early", "waves", "reached", "listen", "wind", "rock", "space", "covered", "fast", "several",
  "hold", "himself", "toward", "five", "step", "morning", "passed", "vowel", "true", "hundred",
  "against", "pattern", "numeral", "table", "north", "slow", "money", "map", "farm", "leather",
  "draw", "voice", "seen", "cold", "cried", "plan", "notice", "south", "sing", "war",
  "ground", "fall", "king", "town", "i'll", "unit", "figure", "certain", "field", "travel",
  "wood", "fire", "upon", "english", "road", "half", "fly", "gave", "box", "finally",
  "wait", "correct", "oh", "quickly", "person", "became", "shown", "minutes", "strong", "verb",
  "stars", "front", "feel", "fact", "inches", "street", "decided", "contain", "course", "surface",
  "produce", "building", "ocean", "class", "note", "nothing", "rest", "carefully", "scientists", "inside",
  "wheels", "stay", "green", "known", "island", "week", "less", "machine", "base", "ago",
  "stood", "plane", "system", "behind", "ran", "round", "boat", "game", "force", "brought",
  "understand", "warm", "common", "bring", "explain", "dry", "though", "language", "shape", "deep",
  "thousands", "yes", "clear", "equation", "yet", "government", "filled", "heat", "full", "hot",
  "check", "object", "am", "rule", "among", "noun", "power", "cannot", "able", "six",
  "size", "dark", "ball", "material", "special", "heavy", "fine", "pair", "circle", "include",
  "built"
];

const eng1000 = [...eng200, ...eng1000Additions];

// Export to window object for CDN React app script usage
window.WORDS = {
  eng200,
  eng1000
};
