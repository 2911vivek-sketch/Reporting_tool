export const TEMPLATE_CONFIG = {
    PCI: {
        templateType: "PCI_DSS",
        formId: "PCI_FORM_001",
    },
    VAPT: {
        templateType: "VAPT",
        formId: "VAPT_FORM_001",
    },
    Audit: {
        templateType: "AUDIT",
        formId: "AUDIT_FORM_001",
    },
    Compliance: {
        templateType: "COMPLIANCE",
        formId: "COMPLIANCE_FORM_001",
    },
};

export const TEMPLATE_TYPE_OPTIONS = [
    { label: "VAPT", value: "VAPT" },
    { label: "PCI DSS", value: "PCI_DSS" },
    { label: "ISO 27001", value: "ISO_27001" },
    { label: "SOC 2", value: "SOC2" },
    { label: "GDPR", value: "GDPR" },
    { label: "Internal Audit", value: "INTERNAL_AUDIT" },
    { label: "Custom", value: "CUSTOM" },
];