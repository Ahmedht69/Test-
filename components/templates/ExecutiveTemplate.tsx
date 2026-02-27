import {
  Document,
  Page,
  Text,
  View,
  StyleSheet,
} from "@react-pdf/renderer";
import type { CVData } from "@/lib/types";

const DARK = "#0f172a";
const ACCENT = "#0ea5e9";
const MUTED = "#64748b";
const LINE = "#e2e8f0";

const s = StyleSheet.create({
  page: {
    fontFamily: "Helvetica",
    fontSize: 10,
    color: DARK,
    paddingHorizontal: 44,
    paddingVertical: 40,
    backgroundColor: "#ffffff",
  },
  header: {
    borderBottomWidth: 3,
    borderBottomColor: DARK,
    paddingBottom: 14,
    marginBottom: 16,
  },
  name: {
    fontSize: 28,
    fontFamily: "Helvetica-Bold",
    color: DARK,
    letterSpacing: -0.5,
  },
  title: {
    fontSize: 12,
    color: ACCENT,
    fontFamily: "Helvetica-Bold",
    marginTop: 2,
    textTransform: "uppercase",
    letterSpacing: 1,
  },
  contactRow: {
    flexDirection: "row",
    gap: 16,
    marginTop: 8,
    color: MUTED,
    fontSize: 9,
  },
  body: { flexDirection: "row", gap: 24 },
  left: { flex: 2 },
  right: { flex: 1 },
  section: { marginBottom: 14 },
  sectionTitle: {
    fontSize: 9,
    fontFamily: "Helvetica-Bold",
    color: ACCENT,
    textTransform: "uppercase",
    letterSpacing: 1.5,
    marginBottom: 8,
    paddingBottom: 3,
    borderBottomWidth: 1,
    borderBottomColor: LINE,
  },
  summary: { lineHeight: 1.7, color: MUTED },
  jobRole: { fontFamily: "Helvetica-Bold", fontSize: 10 },
  jobMeta: { color: MUTED, fontSize: 9, marginTop: 1, marginBottom: 3 },
  bullet: { flexDirection: "row", gap: 4, marginTop: 2, paddingLeft: 4 },
  bulletText: { lineHeight: 1.5, flex: 1, fontSize: 9.5 },
  skillChip: {
    backgroundColor: "#f0f9ff",
    borderWidth: 1,
    borderColor: "#bae6fd",
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: 4,
    fontSize: 9,
    marginBottom: 4,
    marginRight: 4,
  },
  skillRow: { flexDirection: "row", flexWrap: "wrap" },
  eduInstitution: { fontFamily: "Helvetica-Bold", fontSize: 10 },
  eduDegree: { color: MUTED, marginTop: 1, fontSize: 9 },
  langItem: { marginBottom: 4 },
  langName: { fontFamily: "Helvetica-Bold", fontSize: 9.5 },
  langLevel: { color: MUTED, fontSize: 9 },
});

export default function ExecutiveTemplate({ cv }: { cv: CVData }) {
  const { identity: id, experiences, education, skills, languages } = cv;

  return (
    <Document>
      <Page size="A4" style={s.page}>
        {/* Header */}
        <View style={s.header}>
          <Text style={s.name}>
            {id.firstName} {id.lastName}
          </Text>
          {id.title ? <Text style={s.title}>{id.title}</Text> : null}
          <View style={s.contactRow}>
            {id.email ? <Text>{id.email}</Text> : null}
            {id.phone ? <Text>{id.phone}</Text> : null}
            {id.location ? <Text>{id.location}</Text> : null}
            {id.website ? <Text>{id.website}</Text> : null}
            {id.linkedin ? <Text>{id.linkedin}</Text> : null}
          </View>
        </View>

        {/* Two-column body */}
        <View style={s.body}>
          {/* Left column */}
          <View style={s.left}>
            {id.summary ? (
              <View style={s.section}>
                <Text style={s.sectionTitle}>Résumé Exécutif</Text>
                <Text style={s.summary}>{id.summary}</Text>
              </View>
            ) : null}

            {experiences.length > 0 && (
              <View style={s.section}>
                <Text style={s.sectionTitle}>Expériences Professionnelles</Text>
                {experiences.map((exp) => (
                  <View key={exp.id} style={{ marginBottom: 10 }}>
                    <Text style={s.jobRole}>{exp.role}</Text>
                    <Text style={s.jobMeta}>
                      {exp.company}
                      {exp.location ? ` · ${exp.location}` : ""}
                      {exp.startDate
                        ? ` | ${exp.startDate}${exp.endDate ? ` – ${exp.endDate}` : ""}`
                        : ""}
                    </Text>
                    {exp.bullets
                      .filter((b) => b.trim())
                      .map((b, i) => (
                        <View key={i} style={s.bullet}>
                          <Text>▸</Text>
                          <Text style={s.bulletText}>{b}</Text>
                        </View>
                      ))}
                  </View>
                ))}
              </View>
            )}
          </View>

          {/* Right column */}
          <View style={s.right}>
            {education.length > 0 && (
              <View style={s.section}>
                <Text style={s.sectionTitle}>Formation</Text>
                {education.map((edu) => (
                  <View key={edu.id} style={{ marginBottom: 8 }}>
                    <Text style={s.eduInstitution}>{edu.institution}</Text>
                    <Text style={s.eduDegree}>
                      {edu.degree}
                      {edu.field ? ` — ${edu.field}` : ""}
                    </Text>
                    <Text style={{ ...s.eduDegree, marginTop: 1 }}>
                      {edu.startDate}
                      {edu.endDate ? ` – ${edu.endDate}` : ""}
                      {edu.gpa ? ` | ${edu.gpa}` : ""}
                    </Text>
                  </View>
                ))}
              </View>
            )}

            {skills.length > 0 && (
              <View style={s.section}>
                <Text style={s.sectionTitle}>Compétences</Text>
                <View style={s.skillRow}>
                  {skills.map((sk) => (
                    <Text key={sk.id} style={s.skillChip}>
                      {sk.name}
                    </Text>
                  ))}
                </View>
              </View>
            )}

            {languages.length > 0 && (
              <View style={s.section}>
                <Text style={s.sectionTitle}>Langues</Text>
                {languages.map((l) => (
                  <View key={l.id} style={s.langItem}>
                    <Text style={s.langName}>{l.name}</Text>
                    <Text style={s.langLevel}>{l.proficiency}</Text>
                  </View>
                ))}
              </View>
            )}
          </View>
        </View>
      </Page>
    </Document>
  );
}
