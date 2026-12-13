
import { processText } from "./NLPPipeline.js";

import { matchDocuments } from "./TextMLModel.js";

import { backwardChain } from "./InferenceEngine.js";

import {
    sampleJob,
    sampleCandidates
} from "../data/sampleData.js";

// HTML elements
const analyzeBtn = document.getElementById("analyzeBtn");

const addCandidateBtn = document.getElementById("addCandidateBtn");

const loadSamplesBtn = document.getElementById("loadSamplesBtn");

const candidateNameInput = document.getElementById("candidateName");

const cvInput = document.getElementById("cvText");

const jobTitleInput = document.getElementById("jobTitle");

const jobDescriptionInput = document.getElementById("jobDescription");

const resultsDiv = document.getElementById("results");

const keywordsDiv = document.getElementById("keywords");

const entitiesDiv = document.getElementById("entities");

const rulesDiv = document.getElementById("rules");

const explanationDiv = document.getElementById("explanation");

let candidates = [];

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[character]);
}

function showMessage(element, message) {
    element.textContent = message;
}

// Add a candidate manually
addCandidateBtn.addEventListener("click", () => {
    const name = candidateNameInput.value.trim();

    const cv = cvInput.value.trim();

    if (!name || !cv) {
        alert("Please enter the candidate name and CV.");
        return;
    }

    candidates.push({ name, cv });

    candidateNameInput.value = "";
    cvInput.value = "";

    alert("Candidate added successfully.");

    resultsDiv.innerHTML = `
        <p class="empty-message">
            ${candidates.length} candidate(s) added.
            Click Analyze and Rank Candidates.
        </p>
    `;
});

// Load sample job and candidates
loadSamplesBtn.addEventListener("click", () => {
    jobTitleInput.value = sampleJob.title;

    jobDescriptionInput.value = sampleJob.description.trim();

    candidates = sampleCandidates.map(candidate => ({
        ...candidate
    }));

    resultsDiv.innerHTML = `
        <p class="empty-message">
            Sample data loaded. ${candidates.length} candidates are ready.
        </p>
    `;

    alert("Sample data loaded successfully.");
});

// Analyze and rank candidates
analyzeBtn.addEventListener("click", () => {
    const jobTitle = jobTitleInput.value.trim();

    const jobDescription = jobDescriptionInput.value.trim();

    if (!jobTitle || !jobDescription) {
        alert("Please enter the job title and job description.");
        return;
    }

    if (candidates.length === 0) {
        alert("Please add candidates or load sample data.");
        return;
    }

    runAnalysis(jobTitle, jobDescription);
});

function runAnalysis(jobTitle, jobDescription) {
    // Step 1: NLP processing of the job description
    const jobData = processText(jobDescription);

    // Step 2: Extract required skills
    const requiredSkills = jobData.entities.skills;

    // Step 3: TF-IDF and cosine similarity
    const rankedCandidates = matchDocuments(
        jobDescription,
        candidates
    );

    // Step 4: Rule-based inference
    const finalResults = rankedCandidates.map(candidate => {
        const inference = backwardChain({
            ...candidate,
            requiredSkills
        });

        return {
            ...candidate,
            inference
        };
    });

    // Display all results
    displayResults(finalResults);

    // Display NLP output
    displayNLP(jobData);

    // Display inference output
    displayInference(finalResults);

    // Display explanations
    displayExplanation(finalResults);

    // Update 3D arena
    updateArena(finalResults);
}

function displayResults(results) {
    resultsDiv.innerHTML = "";

    results.forEach((candidate, index) => {
        const status = candidate.inference.shortlisted
            ? "SHORTLISTED"
            : candidate.inference.needsReview
                ? "MANUAL REVIEW"
                : "NOT SHORTLISTED";

        const card = document.createElement("div");

        card.className = "result-card";

        card.innerHTML = `
            <h3>${index + 1}. ${escapeHTML(candidate.name)}</h3>

            <p class="score">
                Overall Matching Score: ${candidate.score}%
            </p>

            <p class="result-meta">
                TF-IDF Similarity: ${candidate.similarity}%
            </p>

            <p class="result-meta">
                Skill Coverage: ${candidate.skillCoverage}%
            </p>

            <p class="result-meta">
                Status: ${status}
            </p>

            <p class="result-meta">
                Certainty Factor:
                ${candidate.inference.certaintyFactor}
            </p>

            <p class="result-meta">
                Matched Skills:
                ${candidate.matchedSkills.map(escapeHTML).join(", ") || "None"}
            </p>

            <p class="result-meta">
                Missing Skills:
                ${candidate.missingSkills.map(escapeHTML).join(", ") || "None"}
            </p>
        `;

        resultsDiv.appendChild(card);
    });
}

function displayNLP(jobData) {
    keywordsDiv.innerHTML = `
        <p><strong>Original tokens:</strong> ${jobData.originalTokens.length}</p>
        <p><strong>Filtered tokens:</strong> ${jobData.tokens.length}</p>
        <p><strong>Stemmed tokens:</strong></p>
        <p>${jobData.stemmedTokens.map(escapeHTML).join(", ")}</p>
    `;

    const entities = jobData.entities;

    entitiesDiv.innerHTML = `
        <p><strong>Skills:</strong></p>
        ${entities.skills.map(skill =>
            `<span class="tag">${escapeHTML(skill)}</span>`
        ).join("")}

        <p><strong>Certifications:</strong></p>
        ${entities.certifications.map(cert =>
            `<span class="tag">${escapeHTML(cert)}</span>`
        ).join("")}

        <p><strong>Education:</strong></p>
        ${entities.education.map(item =>
            `<span class="tag">${escapeHTML(item)}</span>`
        ).join("")}

        <p><strong>Locations:</strong></p>
        ${entities.locations.map(location =>
            `<span class="tag">${escapeHTML(location)}</span>`
        ).join("")}

        <p><strong>Experience:</strong>
        ${entities.experience.join(", ") || "Not specified"} years</p>
    `;
}

function displayInference(results) {
    rulesDiv.innerHTML = "";

    results.forEach(candidate => {
        const heading = document.createElement("h4");

        heading.textContent = candidate.name;

        heading.style.color = "#00d5c0";

        rulesDiv.appendChild(heading);

        candidate.inference.firedRules.forEach(rule => {
            const item = document.createElement("div");

            item.className = "rule-item";

            item.textContent =
                `${rule.id}: ${rule.description} (CF: ${rule.cf})`;

            rulesDiv.appendChild(item);
        });
    });
}

function displayExplanation(results) {
    const bestCandidate = results[0];

    if (!bestCandidate) {
        showMessage(explanationDiv, "No candidate results available.");
        return;
    }

    explanationDiv.innerHTML = `
        <p>
            <strong>Top Candidate:</strong>
            ${escapeHTML(bestCandidate.name)}
        </p>

        <p>
            <strong>Matching Score:</strong>
            ${bestCandidate.score}%
        </p>

        <p>
            <strong>Matched Skills:</strong>
            ${bestCandidate.matchedSkills.map(escapeHTML).join(", ") || "None"}
        </p>

        <p>
            <strong>Missing Skills:</strong>
            ${bestCandidate.missingSkills.map(escapeHTML).join(", ") || "None"}
        </p>

        <p>
            <strong>Decision:</strong>
            ${bestCandidate.inference.shortlisted
                ? "Shortlisted"
                : bestCandidate.inference.needsReview
                    ? "Requires manual review"
                    : "Not shortlisted"}
        </p>

        <p>
            <strong>Reason:</strong>
            The system evaluated the candidate using TF-IDF,
            cosine similarity, skill coverage and rule-based
            inference. The final decision should be verified
            by a human recruiter.
        </p>
    `;
}

function updateArena(results) {
    const colors = [
        "#00c9a7",
        "#f4b942",
        "#e85d75"
    ];

    results.slice(0, 3).forEach((candidate, index) => {
        const box = document.getElementById(`candidate${index + 1}`);

        if (!box) return;

        box.setAttribute(
            "color",
            colors[index]
        );

        box.setAttribute(
            "height",
            1 + (candidate.score / 50)
        );

        box.setAttribute(
            "position",
            `${(index - 1) * 2} ${(1 + candidate.score / 50) / 2} -4`
        );
    });
}

console.log("TalentMatch AI initialized successfully.");
