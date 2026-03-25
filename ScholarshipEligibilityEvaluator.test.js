const {
    evaluateScholarship,
    Status,
    EvaluationResult
} = require("./ScholarshipEligibilityEvaluator");

describe("Scholarship Eligibility Evaluator", () => {
    test("deve aprovar candidato quando todos os critérios são plenamente atendidos", () => {
        const result = evaluateScholarship(18, 8.0, 90.0, true, false);

        expect(result).toBeInstanceOf(EvaluationResult);
        expect(result.status).toBe(Status.APPROVED);
        expect(result.reasons).toEqual([
            "Applicant meets all scholarship requirements."
        ]);
    });

    test("deve enviar para MANUAL_REVIEW quando idade está no intervalo 16-17", () => {
        const result = evaluateScholarship(17, 8.0, 90.0, true, false);

        expect(result.status).toBe(Status.MANUAL_REVIEW);
        expect(result.reasons).toContain(
            "Applicant is under 18 and requires manual review."
        );
    });

    test("deve rejeitar por idade abaixo de 16", () => {
        const result = evaluateScholarship(15, 8.0, 90.0, true, false);

        expect(result.status).toBe(Status.REJECTED);
        expect(result.reasons).toContain(
            "Applicant is younger than the minimum age."
        );
    });

    test("deve rejeitar por GPA abaixo de 6.0", () => {
        const result = evaluateScholarship(18, 5.9, 90.0, true, false);

        expect(result.status).toBe(Status.REJECTED);
        expect(result.reasons).toContain("GPA is below the minimum required.");
    });

    test("deve rejeitar por frequência abaixo de 75.0", () => {
        const result = evaluateScholarship(18, 8.0, 74.9, true, false);

        expect(result.status).toBe(Status.REJECTED);
        expect(result.reasons).toContain(
            "Attendance rate is below the minimum required."
        );
    });

    test("deve rejeitar por cursos obrigatórios incompletos", () => {
        const result = evaluateScholarship(18, 8.0, 90.0, false, false);

        expect(result.status).toBe(Status.REJECTED);
        expect(result.reasons).toContain(
            "Required courses have not been completed."
        );
    });

    test("deve rejeitar por histórico disciplinar", () => {
        const result = evaluateScholarship(18, 8.0, 90.0, true, true);

        expect(result.status).toBe(Status.REJECTED);
        expect(result.reasons).toContain(
            "Applicant has a disciplinary record."
        );
    });

    test("deve priorizar REJECTED sobre MANUAL_REVIEW quando ambas condições ocorrem", () => {
        const result = evaluateScholarship(17, 5.5, 90.0, true, false);

        expect(result.status).toBe(Status.REJECTED);
        expect(result.reasons).toContain("GPA is below the minimum required.");
        expect(result.reasons).not.toContain(
            "Applicant is under 18 and requires manual review."
        );
    });

    test("valor limite: gpa = 5.9 deve ir para REJECTED", () => {
        const result = evaluateScholarship(18, 5.9, 90.0, true, false);

        expect(result.status).toBe(Status.REJECTED);
        expect(result.reasons).toContain("GPA is below the minimum required.");
    });

    test("valor limite: gpa = 6.0 deve ir para MANUAL_REVIEW", () => {
        const result = evaluateScholarship(18, 6.0, 90.0, true, false);

        expect(result.status).toBe(Status.MANUAL_REVIEW);
        expect(result.reasons).toContain("GPA is in the manual review range.");
    });

    test("valor limite: gpa = 6.9 deve ir para MANUAL_REVIEW", () => {
        const result = evaluateScholarship(18, 6.9, 90.0, true, false);

        expect(result.status).toBe(Status.MANUAL_REVIEW);
        expect(result.reasons).toContain("GPA is in the manual review range.");
    });

    test("valor limite: gpa = 7.0 deve ir para APPROVED", () => {
        const result = evaluateScholarship(18, 7.0, 90.0, true, false);

        expect(result.status).toBe(Status.APPROVED);
    });

    test("valor limite: attendanceRate = 74.9 deve ir para REJECTED", () => {
        const result = evaluateScholarship(18, 8.0, 74.9, true, false);

        expect(result.status).toBe(Status.REJECTED);
        expect(result.reasons).toContain(
            "Attendance rate is below the minimum required."
        );
    });

    test("valor limite: attendanceRate = 75.0 deve ir para MANUAL_REVIEW", () => {
        const result = evaluateScholarship(18, 8.0, 75.0, true, false);

        expect(result.status).toBe(Status.MANUAL_REVIEW);
        expect(result.reasons).toContain(
            "Attendance rate is in the manual review range."
        );
    });

    test("valor limite: attendanceRate = 79.9 deve ir para MANUAL_REVIEW", () => {
        const result = evaluateScholarship(18, 8.0, 79.9, true, false);

        expect(result.status).toBe(Status.MANUAL_REVIEW);
        expect(result.reasons).toContain(
            "Attendance rate is in the manual review range."
        );
    });

    test("valor limite: attendanceRate = 80.0 deve ir para APPROVED", () => {
        const result = evaluateScholarship(18, 8.0, 80.0, true, false);

        expect(result.status).toBe(Status.APPROVED);
    });

    test("entrada inválida: gpa = NaN deve lançar erro", () => {
        expect(() => {
            evaluateScholarship(18, Number.NaN, 90.0, true, false);
        }).toThrow("GPA must be between 0 and 10.");
    });

    test("entrada inválida: attendanceRate = NaN deve lançar erro", () => {
        expect(() => {
            evaluateScholarship(18, 8.0, Number.NaN, true, false);
        }).toThrow("Attendance rate must be between 0 and 100.");
    });
});