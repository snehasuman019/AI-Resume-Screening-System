/**
 * This file re-exports from the canonical API module at src/api/api.js
 * to maintain backward compatibility with components that import from
 * "../Services/api".
 *
 * All API logic is consolidated in src/api/api.js.
 */

export {
  default,
  uploadResume,
  parseResume,
  getResumeSkills,
  matchResume,
  getCandidates,
  getCandidateById,
  deleteCandidate,
  getCandidateStats,
  getTopCandidates,
  searchCandidatesBySkill,
} from "../api/api";