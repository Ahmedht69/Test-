import {
  Document,
  Page,
  Text,
  View,
  StyleSheet,
  Link,
} from "@react-pdf/renderer";
import type { CVData } from "@/lib/types";

const ACCENT = "#2563eb";
const TEXT = "#1e293b";
const MUTED = "#64748b";
const LINE = "#e2e8f0";

const s = StyleSheet.create({
  page: {
    fontFamily: "Helvetica",
    fontSize: 10,
    color: TEXT,
    paddingHorizontal: 48,
    paddingVertical: 44,
    backgroundColor: "#ffffff",
  },
  name: { fontSize: 24, fontFamily: "Helvetica-Bold", color: TEXT },
  title: { fontSize: 12, color: ACCENT, marginTop: 2 },
  contactRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginTop: 6,
    color: MUTED,
    fontSize: 9,
  },
  divider: {
    borderBottomWidth: 1,
    borderBottomColor: LINE,
    marginVertical: 12,
  },
  sectionTitle: {
    fontSize: 11,
    fontFamily: "Helvetica-Bold",
    color: ACCENT,
    textTransform: "uppercase",
    letterSpacing: 1,
    marginBottom: 8,
  },
  section: { marginBottom: 14 },
  summary: { lineHeight: 1.6, color: MUTED },
  jobHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 2,
  },
  jobRole: { fontFamily: "Helvetica-Bold" },
  jobCompany: { color: MUTED },
  jobDates: { fontSize: 9, color: MUTED },
  bullet: {
    flexDirection: "row",
    gap: 4,
    marginTop: 3,
    paddingLeft: 6,
  },
  bulletText: { lineHeight: 1.5, flex: 1 },
  skillRow: { flexDirection: "row", flexWrap: "wrap", gap: 6 },
  skillChip: {
    backgroundColor: "#f1f5f9",
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 4,
    fontSize: 9,
  },
  langRow: { flexDirection: "row", flexWrap: "wrap", gap: 6 },
  langItem: { fontSize: 10 },
  eduHeader: { flexDirection: "row", justifyContent: "space-between" },
  eduInstitution: { fontFamily: "Helvetica-Bold" },
  eduDegree: { color: MUTED, marginTop: 1 },
});

export default function MinimalistTemplate({ cv }: { cv: CVData }) {
  const { identity: id, experiences, education, skills, languages } = cv;

  return (
    <Document>
      <Page size="A4" style={s.page}>
        {/* Header */}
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

        <View style={s.divider} />

        {/* Summary */}
        {id.summary ? (
          <View style={s.section}>
            <Text style={s.sectionTitle}>Profil</Text>
            <Text style={s.summary}>{id.summary}</Text>
          </View>
        ) : null}

        {/* Experience */}
        {experiences.length > 0 && (
          <View style={s.section}>
            <Text style={s.sectionTitle}>Expériences</Text>
            {experiences.map((exp) => (
              <View key={exp.id} style={{ marginBottom: 10 }}>
                <View style={s.jobHeader}>
                  <View>
                    <Text style={s.jobRole}>{exp.role}</Text>
                    <Text style={s.jobCompany}>
                      {exp.company}
                      {exp.location ? ` · ${exp.location}` : ""}
                    </Text>
                  </View>
                  <Text style={s.jobDates}>
                    {exp.startDate}
                    {exp.endDate ? ` – ${exp.endDate}` : ""}
                  </Text>
                </View>
                {exp.bullets
                  .filter((b) => b.trim())
                  .map((b, i) => (
                    <View key={i} style={s.bullet}>
                      <Text>•</Text>
                      <Text style={s.bulletText}>{b}</Text>
                    </View>
                  ))}
              </View>
            ))}
          </View>
        )}

        {/* Education */}
        {education.length > 0 && (
          <View style={s.section}>
            <Text style={s.sectionTitle}>Formation</Text>
            {education.map((edu) => (
              <View key={edu.id} style={{ marginBottom: 8 }}>
                <View style={s.eduHeader}>
                  <Text style={s.eduInstitution}>{edu.institution}</Text>
                  <Text style={s.jobDates}>
                    {edu.startDate}
                    {edu.endDate ? ` – ${edu.endDate}` : ""}
                  </Text>
                </View>
                <Text style={s.eduDegree}>
                  {edu.degree}
                  {edu.field ? ` — ${edu.field}` : ""}
                  {edu.gpa ? ` (${edu.gpa})` : ""}
                </Text>
              </View>
            ))}
          </View>
        )}

        {/* Skills */}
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

        {/* Languages */}
        {languages.length > 0 && (
          <View style={s.section}>
            <Text style={s.sectionTitle}>Langues</Text>
            <View style={s.langRow}>
              {languages.map((l) => (
                <Text key={l.id} style={s.langItem}>
                  {l.name} ({l.proficiency})
                </Text>
              ))}
            </View>
          </View>
        )}
      </Page>
    </Document>
  );
}
