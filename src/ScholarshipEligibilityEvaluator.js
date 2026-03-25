class Status {
    static APPROVED = "APPROVED";
    static REJECTED = "REJECTED";
    static MANUAL_REVIEW = "MANUAL_REVIEW";
}

class EvaluationResult {
    constructor(status, reasons) {
        this.status = status;
        this.reasons = reasons;
    }
}

function evaluateScholarship(
    age,
    gpa,
    attendanceRate,
    hasRequiredCourses,
    disciplinaryRecord
) {
    validateInputs(gpa, attendanceRate);

    const rejectionReasons = [];
    const reviewReasons = [];

    if (age < 16) {
        rejectionReasons.push("Applicant is younger than the minimum age.");
    } else if (age <= 17) {
        reviewReasons.push("Applicant is under 18 and requires manual review.");
    }

    if (gpa < 6.0) {
        rejectionReasons.push("GPA is below the minimum required.");
    } else if (gpa < 7.0) {
        reviewReasons.push("GPA is in the manual review range.");
    }

    if (attendanceRate < 75.0) {
        rejectionReasons.push("Attendance rate is below the minimum required.");
    } else if (attendanceRate < 80.0) {
        reviewReasons.push("Attendance rate is in the manual review range.");
    }

    if (!hasRequiredCourses) {
        rejectionReasons.push("Required courses have not been completed.");
    }

    if (disciplinaryRecord) {
        rejectionReasons.push("Applicant has a disciplinary record.");
    }

    if (rejectionReasons.length > 0) {
        return new EvaluationResult(Status.REJECTED, rejectionReasons);
    }

    if (reviewReasons.length > 0) {
        return new EvaluationResult(Status.MANUAL_REVIEW, reviewReasons);
    }

    return new EvaluationResult(
        Status.APPROVED,
        ["Applicant meets all scholarship requirements."]
    );
}

function validateInputs(gpa, attendanceRate) {
    if (gpa < 0.0 || gpa > 10.0) {
        throw new Error("GPA must be between 0 and 10.");
    }

    if (attendanceRate < 0.0 || attendanceRate > 100.0) {
        throw new Error("Attendance rate must be between 0 and 100.");
    }
}

if (require.main === module) {
    const result = evaluateScholarship(
        18,
        8.5,
        92.0,
        true,
        false
    );

    console.log(result);
}

module.exports = {
    evaluateScholarship,
    Status,
    EvaluationResult
};