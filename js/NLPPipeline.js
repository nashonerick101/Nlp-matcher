
const stopWords = new Set([
    "the", "is", "a", "an", "and", "or", "in", "on",
    "at", "to", "of", "for", "with", "has", "have",
    "had", "be", "been", "being", "this", "that",
    "their", "they", "we", "our", "you", "your",
    "as", "by", "from", "are", "was", "were",
    "must", "should", "will", "can", "who", "which"
]);

const skillGazetteer = [
    "javascript",
    "python",
    "java",
    "c++",
    "html",
    "css",
    "sql",
    "mysql",
    "networking",
    "cisco",
    "ccna",
    "tcp/ip",
    "routing",
    "switching",
    "firewall",
    "cybersecurity",
    "network administration",
    "troubleshooting",
    "computer science",
    "information technology",
    "machine learning",
    "data analysis",
    "artificial intelligence",
    "cloud computing",
    "linux",
    "microsoft office",
    "network configuration",
    "compTIA network+"
];

const certificationGazetteer = [
    "ccna",
    "comptia network+",
    "comptia security+",
    "cissp",
    "cisco certified",
    "aws certified"
];

function escapeRegex(text) {
    return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export function segmentSentences(text) {
    return text
        .split(/[.!?]+/)
        .map(sentence => sentence.trim())
        .filter(sentence => sentence.length > 0);
}

export function tokenize(text) {
    return text
        .toLowerCase()
        .match(/[a-z0-9+#]+(?:\/[a-z0-9+#]+)*/g) || [];
}

export function removeStopWords(tokens) {
    return tokens.filter(token => !stopWords.has(token));
}

export function stemWord(word) {
    if (word.length > 5 && word.endsWith("ing")) {
        return word.slice(0, -3);
    }

    if (word.length > 4 && word.endsWith("ed")) {
        return word.slice(0, -2);
    }

    if (word.length > 4 && word.endsWith("es")) {
        return word.slice(0, -2);
    }

    if (word.length > 3 && word.endsWith("s")) {
        return word.slice(0, -1);
    }

    return word;
}

export function extractEntities(text) {
    const lowerText = text.toLowerCase();

    const skills = skillGazetteer.filter(skill => {
        const pattern = new RegExp(
            `\\b${escapeRegex(skill)}\\b`,
            "i"
        );

        return pattern.test(lowerText);
    });

    const certifications = certificationGazetteer.filter(cert => {
        const pattern = new RegExp(
            `\\b${escapeRegex(cert)}\\b`,
            "i"
        );

        return pattern.test(lowerText);
    });

    const experienceMatches = [
        ...text.matchAll(/(\d+)\+?\s*(?:years?|yrs?)(?:\s+of)?\s+experience/gi)
    ];

    const experience = experienceMatches.map(match => Number(match[1]));

    const emails = text.match(
        /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi
    ) || [];

    const phones = text.match(
        /(?:\+254|0)(?:7|1)\d{8}\b/g
    ) || [];

    const kraPins = text.match(
        /\b[A-Z]\d{9}[A-Z]\b/gi
    ) || [];

    const locations = [
        "Nairobi",
        "Nakuru",
        "Naivasha",
        "Mombasa",
        "Kisumu",
        "Nyeri",
        "Gilgil",
        "Eldoret",
        "Thika"
    ].filter(location =>
        new RegExp(`\\b${location}\\b`, "i").test(text)
    );

    const education = [
        "bachelor's degree",
        "bachelors degree",
        "degree",
        "diploma",
        "master's degree",
        "masters degree",
        "computer science",
        "information technology"
    ].filter(item =>
        lowerText.includes(item)
    );

    return {
        skills,
        certifications,
        experience,
        emails,
        phones,
        kraPins,
        locations,
        education
    };
}

export function processText(text) {
    const sentences = segmentSentences(text);

    const originalTokens = tokenize(text);

    const filteredTokens = removeStopWords(originalTokens);

    const stemmedTokens = filteredTokens.map(stemWord);

    const entities = extractEntities(text);

    return {
        sentences,
        originalTokens,
        tokens: filteredTokens,
        stemmedTokens,
        entities
    };
}
