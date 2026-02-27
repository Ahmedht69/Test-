import {
  Document,
  Page,
  Text,
  View,
  StyleSheet,
} from "@react-pdf/renderer";
import type { CVData } from "@/lib/types";

const SIDEBAR_BG = "#1e3a8a";
const SIDEBAR_TEXT = "#ffffff";
const SIDEBAR_MUTED = "#93c5fd";
const ACCENT = "#3b82f6";
const TEXT = "#1e293b";
const MUTED = "#475569";

const s = StyleSheet.create({
  page: {
    fontFamily: "Helvetica",
    fontSize: 10,
    flexDirection: "row",
    backgroundColor: "#ffffff",
  },
  sidebar: {
    width: "34%",
    backgroundColor: SIDEBAR_BG,
    paddingHorizontal: 20,
    paddingVertical: 36,
    color: SIDEBAR_TEXT,
  },
  main: {
    flex: 1,
    paddingHorizontal: 28,
    paddingVertical: 36,
    color: TEXT,
  },
  // Sidebar
  sidebarName: {
    fontSize: 18,
    fontFamily: "Helvetica-Bold",
    color: SIDEBAR_TEXT,
    lineHeight: 1.3,
  },
  sidebarTitle: {
    fontSize: 10,
    color: SIDEBAR_MUTED,
    marginTop: 4,
    marginBottom: 16,
  },
  sidebarSection: { marginBottom: 16 },
  sidebarSectionTitle: {
    fontSize: 9,
    fontFamily: "Helvetica-Bold",
    color: SIDEBAR_MUTED,
    textTransform: "uppercase",
    letterSpacing: 1,
    marginBottom: 6,
    borderBottomWidth: 1,
    borderBottomColor: "#1d4ed8",
    paddingBottom: 4,
  },
  sidebarText: { fontSize: 9, color: SIDEBAR_TEXT, marginBottom: 3, lineHeight: 1.5 },
  skillRow: { flexDirection: "row", justifyContent: "space-between", marginBottom: 4 },
  skillBar: { height: 4, backgroundColor: "#1d4ed8", borderRadius: 2, marginTop: 2 },
  skillFill: { height: 4, backgroundColor: ACCENT, borderRadius: 2 },
  // Main
  mainSection: { marginBottom: 16 },
  mainSectionTitle: {
    fontSize: 11,
    fontFamily: "Helvetica-Bold",
    color: ACCENT,
    textTransform: "uppercase",
    letterSpacing: 1,
    marginBottom: 8,
    borderBottomWidth: 1.5,
    borderBottomColor: ACCENT,
    paddingBottom: 3,
  },
  summary: { lineHeight: 1.6, color: MUTED, fontSize: 10 },
  jobHeader: { flexDirection: "row", justifyContent: "space-between", marginBottom: 2 },
  jobRole: { fontFamily: "Helvetica-Bold", fontSize: 10 },
  jobCompany: { color: MUTED, fontSize: 9 },
  jobDates: { fontSize: 9, color: MUTED },
  bullet: { flexDirection: "row", gap: 4, marginTop: 3, paddingLeft: 6 },
  bulletText: { lineHeight: 1.5, flex: 1 },
  eduHeader: { flexDirection: "row", justifyContent: "space-between" },
  eduInstitution: { fontFamily: "Helvetica-Bold" },
  eduDegree: { color: MUTED, marginTop: 1 },
});

export default function CreativeTemplate({ cv }: { cv: CVData }) {
  const { identity: id, experiences, education, skills, languages } = cv;

  return (
    <Document>
      <Page size="A4" style={s.page}>
        {/* Sidebar */}
        <View style={s.sidebar}>
          <Text style={s.sidebarName}>
            {id.firstName}{"\n"}{id.lastName}
          </Text>
          {id.title ? <Text style={s.sidebarTitle}>{id.title}</Text> : null}

          {/* Contact */}
          <View style={s.sidebarSection}>
            <Text style={s.sidebarSectionTitle}>Contact</Text>
            {id.email ? <Text style={s.sidebarText}>{id.email}</Text> : null}
            {id.phone ? <Text style={s.sidebarText}>{id.phone}</Text> : null}
            {id.location ? <Text style={s.sidebarText}>{id.location}</Text> : null}
            {id.website ? <Text style={s.sidebarText}>{id.website}</Text> : null}
            {id.linkedin ? <Text style={s.sidebarText}>{id.linkedin}</Text> : null}
          </View>

          {/* Skills */}
          {skills.length > 0 && (
            <View style={s.sidebarSection}>
              <Text style={s.sidebarSectionTitle}>Compétences</Text>
              {skills.map((sk) => (
                <View key={sk.id} style={{ marginBottom: 6 }}>
                  <View style={s.skillRow}>
                    <Text style={s.sidebarText}>{sk.name}</Text>
                    <Text style={{ ...s.sidebarText, color: SIDEBAR_MUTED }}>
                      {sk.level}/5
                    </Text>
                  </View>
                  <View style={s.skillBar}>
                    <View style={{ ...s.skillFill, width: `${(sk.level / 5) * 100}%` }} />
                  </View>
                </View>
              ))}
            </View>
          )}

          {/* Languages */}
          {languages.length > 0 && (
            <View style={s.sidebarSection}>
              <Text style={s.sidebarSectionTitle}>Langues</Text>
              {languages.map((l) => (
                <View key={l.id} style={{ marginBottom: 4 }}>
                  <Text style={s.sidebarText}>{l.name}</Text>
                  <Text style={{ ...s.sidebarText, color: SIDEBAR_MUTED }}>
                    {l.proficiency}
                  </Text>
                </View>
              ))}
            </View>
          )}
        </View>

        {/* Main content */}
        <View style={s.main}>
          {id.summary ? (
            <View style={s.mainSection}>
              <Text style={s.mainSectionTitle}>Profil</Text>
              <Text style={s.summary}>{id.summary}</Text>
            </View>
          ) : null}

          {experiences.length > 0 && (
            <View style={s.mainSection}>
              <Text style={s.mainSectionTitle}>Expériences</Text>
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

          {education.length > 0 && (
            <View style={s.mainSection}>
              <Text style={s.mainSectionTitle}>Formation</Text>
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
        </View>
      </Page>
    </Document>
  );
}
