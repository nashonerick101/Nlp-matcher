
import {
    tokenize,
    removeStopWords,
    segmentSentences,
    extractEntities,
    processText
} from "../js/NLPPipeline.js";

import {
    cosineSimilarity,
    matchDocuments
} from "../js/TextMLModel.js";

import {
    knowledgeBase,
    backwardChain
} from "../js/InferenceEngine.js";

import {
    sampleJob,
    sampleCandidates
} from "../data/sampleData.js";

const tests = [];

function test(name, callback) {
    try {
        callback();

        tests.push({
            name,
            passed: true
        });
    } catch (error) {
        tests.push({
            name,
            passed: false,
            error: error.message
        });
    }
}

function assert(condition, message) {
    if (!condition) {
        throw new Error(message);
    }
}

// Test 1
test("Tokenization works", () => {
    const tokens = tokenize("Python and Java programming");

    assert(tokens.includes("python"), "Python token missing");
    assert(tokens.includes("java"), "Java token missing");
});

// Test 2
test("Stop word removal works", () => {
    const tokens = removeStopWords([
        "the",
        "python",
        "is",
        "useful"
    ]);

    assert(!tokens.includes("the"), "Stop word was not removed");
});

// Test 3
test("Sentence segmentation works", () => {
    const sentences = segmentSentences(
        "I know Python. I know Java!"
    );

    assert(sentences.length === 2, "Incorrect sentence count");
});

// Test 4
test("CCNA entity extraction works", () => {
    const entities = extractEntities(
        "I have CCNA certification."
    );

    assert(
        entities.certifications.includes("ccna"),
        "CCNA not detected"
    );
});

// Test 5
test("KRA PIN extraction works", () => {
    const entities = extractEntities(
        "My KRA PIN is A123456789B."
    );

    assert(
        entities.kraPins.length === 1,
        "KRA PIN not detected"
    );
});

// Test 6
test("Experience extraction works", () => {
    const entities = extractEntities(
        "I have 5 years of experience."
    );

    assert(
        entities.experience.includes(5),
        "Experience not extracted"
    );
});

// Test 7
test("NLP pipeline returns tokens", () => {
    const result = processText("Python programming and networking");

    assert(
        result.stemmedTokens.length > 0,
        "No stemmed tokens returned"
    );
});

// Test 8
test("Cosine similarity of identical vectors is 1", () => {
    const similarity = cosineSimilarity(
        { python: 1, java: 2 },
        { python: 1, java: 2 }
    );

    assert(
        Math.abs(similarity - 1) < 0.0001,
        "Identical vectors should have similarity 1"
    );
});

// Test 9
test("Cosine similarity of unrelated vectors is 0", () => {
    const similarity = cosineSimilarity(
        { python: 1 },
        { networking: 1 }
    );

    assert(
        similarity === 0,
        "Unrelated vectors should have similarity 0"
    );
});

// Test 10
test("TF-IDF candidate ranking works", () => {
    const results = matchDocuments(
        sampleJob.description,
        sampleCandidates
    );

    assert(
        results.length === 3,
        "Expected three ranked candidates"
    );

    assert(
        results[0].score >= results[1].score,
        "Candidates are not ranked correctly"
    );
});

// Test 11
test("Knowledge base contains at least 25 rules", () => {
    assert(
        knowledgeBase.length >= 25,
        "Insufficient inference rules"
    );
});

// Test 12
test("Inference engine identifies a qualified candidate", () => {
    const results = matchDocuments(
        sampleJob.description,
        sampleCandidates
    );

    const candidate = results[0];

    const inference = backwardChain({
        ...candidate,
        requiredSkills: processText(
            sampleJob.description
        ).entities.skills
    });

    assert(
        inference.firedRules.length > 0,
        "No rules were fired"
    );
});

function runTests() {
    console.log("\nTALENTMATCH AI TEST RESULTS\n");

    tests.forEach((result, index) => {
        console.log(
            `${index + 1}. ${result.passed ? "PASS" : "FAIL"} - ${result.name}`
        );

        if (!result.passed) {
            console.log("   Error:", result.error);
        }
    });

    const passed = tests.filter(test => test.passed).length;

    console.log(`\n${passed}/${tests.length} tests passed.`);

    return tests;
}

runTests();
