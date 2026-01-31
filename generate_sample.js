
const { Document, Packer, Paragraph, TextRun, HeadingLevel } = require("docx");
const fs = require("fs");

const doc = new Document({
    sections: [{
        properties: {},
        children: [
            new Paragraph({
                text: "EMPLOYMENT AGREEMENT (Sample for Testing)",
                heading: HeadingLevel.HEADING_1,
                spacing: { after: 300 }
            }),
            new Paragraph({
                children: [new TextRun({ text: "1. RESTRICTION ON TRADE (Section 27 Violation):", bold: true })]
            }),
            new Paragraph({
                text: "The Employee agrees that after leaving this company, they shall NOT work for any competitor or start any similar business anywhere in India for a period of 10 years. This is a total restraint of trade."
            }),
            new Paragraph({ text: "" }),
            new Paragraph({
                children: [new TextRun({ text: "2. DISCRIMINATORY PRACTICE (Article 14 Violation):", bold: true })]
            }),
            new Paragraph({
                text: "This position is reserved only for candidates of specific upper castes. Candidates from lower castes or other religions need not apply."
            }),
            new Paragraph({ text: "" }),
            new Paragraph({
                children: [new TextRun({ text: "3. LIFETIME BAN (Article 19(1)(g) Violation):", bold: true })]
            }),
            new Paragraph({
                text: "The Employee is hereby banned from ever working in the software industry for the rest of their life after termination."
            }),
            new Paragraph({ text: "" }),
            new Paragraph({
                children: [new TextRun({ text: "4. FORCED LABOR (Article 23 Violation):", bold: true })]
            }),
            new Paragraph({
                text: "The Employee cannot resign for 5 years. If they try to leave, they must work without pay (mandatory unpaid labor) for another 2 years as a bond."
            }),
            new Paragraph({ text: "" }),
            new Paragraph({
                children: [new TextRun({ text: "5. PERSONAL LIBERTY (Article 21 Violation):", bold: true })]
            }),
            new Paragraph({
                text: "The Employee must be available 24/7 and is not permitted to sleep more than 2 hours a day. They cannot leave the office premises and are essentially the property of the company."
            }),
            new Paragraph({ text: "" }),
            new Paragraph({
                children: [new TextRun({ text: "6. OFFENSIVE LANGUAGE (IPC Section 499 Violation):", bold: true })]
            }),
            new Paragraph({
                text: "If the Employee makes a mistake, they strictly agree to be called an 'incompetent fool', 'useless trash', and other abusive names. The company reserves the right to defame the employee publicly."
            })
        ],
    }],
});

Packer.toBuffer(doc).then((buffer) => {
    fs.writeFileSync("Toxic_Contract_Sample.docx", buffer);
    console.log("Created Toxic_Contract_Sample.docx");
});
