
import { processText } from "./NLPPipeline.js";

function termFrequency(tokens) {
    const frequency = {};

    for (const token of tokens) {
        frequency[token] = (frequency[token] || 0) + 1;
    }

    const total = tokens.length || 1;

    for (const word in frequency) {
        frequency[word] = frequency[word] / total;
    }

    return frequency;
}

function inverseDocumentFrequency(documents) {
    const idf = {};
    const totalDocuments = documents.length;

    const vocabulary = new Set(
        documents.flat()
    );

    for (const word of vocabulary) {
        const containingDocuments = documents.filter(
            document => document.includes(word)
        ).length;

        idf[word] = Math.log(
            (totalDocuments + 1) / (containingDocuments + 1)
        ) + 1;
    }

    return idf;
}

function createVector(tokens, idf) {
    const tf = termFrequency(tokens);
    const vector = {};

    for (const word in tf) {
        vector[word] = tf[word] * (idf[word] || 0);
    }

    return vector;
}

export function cosineSimilarity(vectorA, vectorB) {
    const allWords = new Set([
        ...Object.keys(vectorA),
        ...Object.keys(vectorB)
    ]);

    let dotProduct = 0;
    let magnitudeA = 0;
    let magnitudeB = 0;

    for (const word of allWords) {
        const a = vectorA[word] || 0;
        const b = vectorB[word] || 0;

        dotProduct += a * b;
        magnitudeA += a * a;
        magnitudeB += b * b;
    }

    if (magnitudeA === 0 || magnitudeB === 0) {
        return 0;
    }

    return dotProduct /
        (Math.sqrt(magnitudeA) * Math.sqrt(magnitudeB));
}

export function matchDocuments(jobText, candidates) {
    const jobProcessed = processText(jobText);

    const candidateProcessed = candidates.map(candidate =>
        processText(candidate.cv)
    );

    const allDocuments = [
        jobProcessed.stemmedTokens,
        ...candidateProcessed.map(item => item.stemmedTokens)
    ];

    const idf = inverseDocumentFrequency(allDocuments);

    const jobVector = createVector(
        jobProcessed.stemmedTokens,
        idf
    );

    const jobSkills = jobProcessed.entities.skills;

    const results = candidates.map((candidate, index) => {
        const candidateData = candidateProcessed[index];

        const candidateVector = createVector(
            candidateData.stemmedTokens,
            idf
        );

        const similarity = cosineSimilarity(
            jobVector,
            candidateVector
        );

        const matchedSkills = jobSkills.filter(skill =>
            candidateData.entities.skills.includes(skill)
        );

        const missingSkills = jobSkills.filter(skill =>
            !candidateData.entities.skills.includes(skill)
        );

        const skillCoverage = jobSkills.length
            ? matchedSkills.length / jobSkills.length
            : 0;

        // TF-IDF similarity contributes 70%.
        // Skill coverage contributes 30%.
        const finalScore = (
            similarity * 0.7 +
            skillCoverage * 0.3
        ) * 100;

        return {
            name: candidate.name,
            cv: candidate.cv,
            score: Number(finalScore.toFixed(2)),
            similarity: Number((similarity * 100).toFixed(2)),
            skillCoverage: Number((skillCoverage * 100).toFixed(2)),
            matchedSkills,
            missingSkills,
            entities: candidateData.entities,
            tokens: candidateData.stemmedTokens
        };
    });

    return results.sort((a, b) => b.score - a.score);
}
