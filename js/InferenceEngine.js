
export const knowledgeBase = [
    {
        id: "R01",
        conclusion: "has_technical_skill",
        description: "Candidate possesses a required technical skill.",
        condition: c => c.entities.skills.length > 0,
        cf: 0.9
    },
    {
        id: "R02",
        conclusion: "has_ccna",
        description: "Candidate has CCNA certification.",
        condition: c => c.entities.certifications.includes("ccna"),
        cf: 0.95
    },
    {
        id: "R03",
        conclusion: "has_degree",
        description: "Candidate has a degree qualification.",
        condition: c => c.entities.education.some(e => e.includes("degree")),
        cf: 0.85
    },
    {
        id: "R04",
        conclusion: "has_diploma",
        description: "Candidate has a diploma qualification.",
        condition: c => c.entities.education.includes("diploma"),
        cf: 0.75
    },
    {
        id: "R05",
        conclusion: "has_experience",
        description: "Candidate has professional experience.",
        condition: c => c.entities.experience.length > 0,
        cf: 0.8
    },
    {
        id: "R06",
        conclusion: "meets_experience",
        description: "Candidate has at least three years of experience.",
        condition: c => Math.max(0, ...c.entities.experience) >= 3,
        cf: 0.95
    },
    {
        id: "R07",
        conclusion: "has_networking",
        description: "Candidate has networking skills.",
        condition: c => c.entities.skills.includes("networking"),
        cf: 0.9
    },
    {
        id: "R08",
        conclusion: "has_cisco",
        description: "Candidate has Cisco networking skills.",
        condition: c => c.entities.skills.includes("cisco"),
        cf: 0.9
    },
    {
        id: "R09",
        conclusion: "has_tcp",
        description: "Candidate knows TCP/IP.",
        condition: c => c.entities.skills.includes("tcp/ip"),
        cf: 0.9
    },
    {
        id: "R10",
        conclusion: "has_routing",
        description: "Candidate has routing skills.",
        condition: c => c.entities.skills.includes("routing"),
        cf: 0.85
    },
    {
        id: "R11",
        conclusion: "has_switching",
        description: "Candidate has switching skills.",
        condition: c => c.entities.skills.includes("switching"),
        cf: 0.85
    },
    {
        id: "R12",
        conclusion: "has_firewall",
        description: "Candidate has firewall skills.",
        condition: c => c.entities.skills.includes("firewall"),
        cf: 0.9
    },
    {
        id: "R13",
        conclusion: "has_cybersecurity",
        description: "Candidate has cybersecurity knowledge.",
        condition: c => c.entities.skills.includes("cybersecurity"),
        cf: 0.9
    },
    {
        id: "R14",
        conclusion: "has_troubleshooting",
        description: "Candidate has troubleshooting skills.",
        condition: c => c.entities.skills.includes("troubleshooting"),
        cf: 0.85
    },
    {
        id: "R15",
        conclusion: "has_it_education",
        description: "Candidate has IT or Computer Science education.",
        condition: c => c.entities.education.some(e =>
            e.includes("computer science") ||
            e.includes("information technology")
        ),
        cf: 0.9
    },
    {
        id: "R16",
        conclusion: "has_contact",
        description: "Candidate provides an email address or phone number.",
        condition: c => c.entities.emails.length > 0 ||
                        c.entities.phones.length > 0,
        cf: 0.8
    },
    {
        id: "R17",
        conclusion: "has_email",
        description: "Candidate provides an email address.",
        condition: c => c.entities.emails.length > 0,
        cf: 0.85
    },
    {
        id: "R18",
        conclusion: "has_phone",
        description: "Candidate provides a phone number.",
        condition: c => c.entities.phones.length > 0,
        cf: 0.85
    },
    {
        id: "R19",
        conclusion: "has_kra_pin",
        description: "Candidate provides a KRA PIN pattern.",
        condition: c => c.entities.kraPins.length > 0,
        cf: 0.8
    },
    {
        id: "R20",
        conclusion: "has_location",
        description: "Candidate mentions a recognized Kenyan location.",
        condition: c => c.entities.locations.length > 0,
        cf: 0.7
    },
    {
        id: "R21",
        conclusion: "strong_skill_match",
        description: "Candidate matches at least half of the required skills.",
        condition: c => c.matchedSkills.length >=
            Math.ceil(c.requiredSkills.length / 2),
        cf: 0.9
    },
    {
        id: "R22",
        conclusion: "excellent_skill_match",
        description: "Candidate matches at least 80% of required skills.",
        condition: c => c.requiredSkills.length > 0 &&
            c.matchedSkills.length / c.requiredSkills.length >= 0.8,
        cf: 0.95
    },
    {
        id: "R23",
        conclusion: "low_skill_match",
        description: "Candidate matches fewer than half of required skills.",
        condition: c => c.requiredSkills.length > 0 &&
            c.matchedSkills.length / c.requiredSkills.length < 0.5,
        cf: -0.7
    },
    {
        id: "R24",
        conclusion: "low_similarity",
        description: "Candidate has a low semantic similarity score.",
        condition: c => c.score < 40,
        cf: -0.8
    },
    {
        id: "R25",
        conclusion: "good_similarity",
        description: "Candidate has a similarity score of at least 60%.",
        condition: c => c.score >= 60,
        cf: 0.85
    },
    {
        id: "R26",
        conclusion: "high_similarity",
        description: "Candidate has a similarity score of at least 80%.",
        condition: c => c.score >= 80,
        cf: 0.95
    },
    {
        id: "R27",
        conclusion: "missing_certification",
        description: "Candidate lacks the requested CCNA certification.",
        condition: c => !c.entities.certifications.includes("ccna"),
        cf: -0.5
    },
    {
        id: "R28",
        conclusion: "insufficient_experience",
        description: "Candidate has less than three years or no stated experience.",
        condition: c => Math.max(0, ...c.entities.experience) < 3,
        cf: -0.7
    },
    {
        id: "R29",
        conclusion: "needs_review",
        description: "Candidate requires manual verification.",
        condition: c => c.entities.emails.length === 0 ||
                        c.entities.phones.length === 0,
        cf: -0.3
    },
    {
        id: "R30",
        conclusion: "strong_candidate",
        description: "Candidate has good similarity and sufficient experience.",
        condition: c => c.score >= 60 &&
            Math.max(0, ...c.entities.experience) >= 3,
        cf: 0.95
    },
    {
        id: "R31",
        conclusion: "shortlisted",
        description: "Candidate meets the main matching requirements.",
        condition: c => c.score >= 60 &&
            c.matchedSkills.length >= 2 &&
            Math.max(0, ...c.entities.experience) >= 3,
        cf: 0.95
    },
    {
        id: "R32",
        conclusion: "manual_review",
        description: "Candidate should be reviewed by a human recruiter.",
        condition: c => c.score >= 40 && c.score < 60,
        cf: 0.65
    }
];

export function backwardChain(candidate) {
    const facts = [];
    const firedRules = [];

    const context = {
        ...candidate,
        requiredSkills: candidate.requiredSkills || [],
        matchedSkills: candidate.matchedSkills || []
    };

    function prove(goal) {
        const relevantRules = knowledgeBase.filter(
            rule => rule.conclusion === goal
        );

        let proved = false;

        for (const rule of relevantRules) {
            if (rule.condition(context)) {
                firedRules.push(rule);
                facts.push(rule.conclusion);
                proved = true;
            }
        }

        return proved;
    }

    const goals = [
        "has_technical_skill",
        "has_ccna",
        "has_degree",
        "has_diploma",
        "has_experience",
        "meets_experience",
        "has_networking",
        "has_cisco",
        "has_tcp",
        "has_routing",
        "has_switching",
        "has_firewall",
        "has_cybersecurity",
        "has_troubleshooting",
        "has_it_education",
        "has_contact",
        "has_email",
        "has_phone",
        "has_kra_pin",
        "has_location",
        "strong_skill_match",
        "excellent_skill_match",
        "low_skill_match",
        "low_similarity",
        "good_similarity",
        "high_similarity",
        "missing_certification",
        "insufficient_experience",
        "needs_review",
        "strong_candidate",
        "shortlisted",
        "manual_review"
    ];

    for (const goal of goals) {
        prove(goal);
    }

    let positive = 0;
    let negative = 0;

    for (const rule of firedRules) {
        if (rule.cf > 0) {
            positive = positive + rule.cf * (1 - positive);
        } else {
            const value = Math.abs(rule.cf);
            negative = negative + value * (1 - negative);
        }
    }

    const certaintyFactor = positive - negative;

    return {
        facts: [...new Set(facts)],
        firedRules,
        certaintyFactor: Number(certaintyFactor.toFixed(3)),
        shortlisted: facts.includes("shortlisted"),
        needsReview:
            facts.includes("manual_review") ||
            facts.includes("needs_review")
    };
}
