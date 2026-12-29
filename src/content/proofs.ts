export const PROOFS = {
  a: [
    { l: 'A+A.B', r: 'A', cols: ['A.B'] },
    { l: 'A.(A+B)', r: 'A', cols: ['A+B'] },
    { l: "A+A'.B", r: 'A+B', cols: ["A'", "A'.B"] },
    { l: "A.(A'+B)", r: 'A.B', cols: ["A'", "A'+B"] },
    { l: "A.B+A.B'", r: 'A', cols: ["B'", 'A.B', "A.B'"] },
    { l: "(A+B).(A+B')", r: 'A', cols: ["B'", 'A+B', "A+B'"] },
  ],
  a3: [
    { l: 'A+B.C', r: '(A+B).(A+C)', cols: ['B.C', 'A+B', 'A+C'] },
    { l: 'A.(B+C)', r: 'A.B+A.C', cols: ['B+C', 'A.B', 'A.C'] },
    { l: '(A+B)+C', r: 'A+(B+C)', cols: ['A+B', 'B+C'] },
    { l: '(A.B).C', r: 'A.(B.C)', cols: ['A.B', 'B.C'] },
    { l: "A.B+A'.C+B.C", r: "A.B+A'.C", cols: ["A'", 'A.B', "A'.C", 'B.C'] },
  ],
  d2: [
    { l: "(A+B)'", r: "A'.B'", cols: ['A+B', "A'", "B'"] },
    { l: "(A.B)'", r: "A'+B'", cols: ['A.B', "A'", "B'"] },
  ],
  d3: [
    { l: "(A+B+C)'", r: "A'.B'.C'", cols: ['A+B+C'] },
    { l: "(A.B.C)'", r: "A'+B'+C'", cols: ['A.B.C'] },
  ],
}
