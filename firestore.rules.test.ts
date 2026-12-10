/**
 * Security test suite verifying all "Dirty Dozen" adversarial payloads
 * against firestore.rules using @firebase/rules-unit-testing (emulator).
 */
export const dirtyDozenPayloads = [
  {
    name: 'Identity Spoofing on Bookmark Create',
    path: 'users/victim_uid/bookmarks/bm_1',
    auth: { uid: 'attacker_uid', email_verified: true },
    data: { userId: 'victim_uid', itemId: 'q1', itemType: 'pyq', title: 'Test', subtitle: 'Sub' },
    expected: 'PERMISSION_DENIED',
  },
  {
    name: 'Shadow Update Ghost Field on Profile',
    path: 'users/attacker_uid',
    auth: { uid: 'attacker_uid', email_verified: true },
    data: { todayCompleted: 10, isAdmin: true },
    expected: 'PERMISSION_DENIED',
  },
  {
    name: 'Unverified Email Write Rejection',
    path: 'users/u1/bookmarks/bm_2',
    auth: { uid: 'u1', email_verified: false },
    data: { userId: 'u1', itemId: 'q2', itemType: 'vocab', title: 'Word', subtitle: 'Meaning' },
    expected: 'PERMISSION_DENIED',
  },
  {
    name: 'Admin Email Spoof with Unverified Email',
    path: 'customQuestions/cq_1',
    auth: { uid: 'spoof_uid', email: 'purukumar67893@gmail.com', email_verified: false },
    data: { exam: 'CDS', isPublished: true },
    expected: 'PERMISSION_DENIED',
  },
  {
    name: 'ID Poisoning (>128 chars)',
    path: `users/u1/bookmarks/${'a'.repeat(200)}`,
    auth: { uid: 'u1', email_verified: true },
    data: { userId: 'u1', itemId: 'q1', itemType: 'pyq', title: 'Test', subtitle: 'Sub' },
    expected: 'PERMISSION_DENIED',
  },
  {
    name: 'Client Timestamp Forgery on MockAttempt',
    path: 'users/u1/mockAttempts/m_1',
    auth: { uid: 'u1', email_verified: true },
    data: { userId: 'u1', exam: 'CDS', createdAt: new Date('2020-01-01').toISOString() },
    expected: 'PERMISSION_DENIED',
  },
  {
    name: 'Immutable createdAt Mutation on MistakeRecord',
    path: 'users/u1/mistakes/mk_1',
    auth: { uid: 'u1', email_verified: true },
    data: { resolved: true, createdAt: new Date().toISOString() },
    expected: 'PERMISSION_DENIED',
  },
  {
    name: 'Cross-User Mistake List Query',
    path: 'users/victim_uid/mistakes',
    auth: { uid: 'attacker_uid', email_verified: true },
    operation: 'list',
    expected: 'PERMISSION_DENIED',
  },
  {
    name: 'Unpublished Draft Question Read by Non-Admin',
    path: 'customQuestions/draft_1',
    auth: { uid: 'student_uid', email_verified: true },
    existingDoc: { isPublished: false },
    operation: 'get',
    expected: 'PERMISSION_DENIED',
  },
  {
    name: 'Non-Admin Custom Question Creation',
    path: 'customQuestions/cq_2',
    auth: { uid: 'student_uid', email_verified: true },
    data: { exam: 'AFCAT', isPublished: true },
    expected: 'PERMISSION_DENIED',
  },
  {
    name: 'Malformed Options Array on Custom Question',
    path: 'customQuestions/cq_3',
    auth: { uid: 'admin_uid', email: 'purukumar67893@gmail.com', email_verified: true },
    data: { exam: 'NDA', options: ['Only one'], correctIndex: 5, isPublished: true },
    expected: 'PERMISSION_DENIED',
  },
  {
    name: 'Self-Assigned Admin Escalation',
    path: 'admins/attacker_uid',
    auth: { uid: 'attacker_uid', email_verified: true },
    data: { role: 'admin' },
    expected: 'PERMISSION_DENIED',
  },
];
